from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':340,'height':540}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto((root/'extension/index.html').as_uri()); page.evaluate('localStorage.clear()');page.reload()
 assert page.locator('.pick').count()==32
 page.locator('#search').fill('griddder');assert page.locator('.pick').count()==1
 page.locator('.star').click();page.locator('[data-mode=fav]').click();assert page.locator('.pick').count()==1
 page.reload();page.locator('[data-mode=fav]').click();assert page.locator('.pick').count()==1
 page.locator('[data-mode=all]').click();page.locator('#category').select_option('02');assert page.locator('.pick').count()==6
 page.locator('#category').select_option('all');page.locator('#search').fill('griddder')
 page.evaluate('window.__adobe_cep__={getSystemPath:()=>"C:/Test",evalScript:(s,cb)=>{window.lastCall=s;cb("OK")}}');page.locator('#run').click();assert 'run(4,' in page.evaluate('lastCall')
 page.locator('#search').fill('');page.locator('[data-mode=recent]').click();assert page.locator('.pick').count()==1
 page.locator('[data-mode=all]').click();page.locator('#search').fill('forceCloseOtherDocuments');page.on('dialog',lambda d:d.dismiss());page.locator('#run').click();assert 'run(4,' in page.evaluate('lastCall')
 page.locator('#search').fill('zzzzzz');assert page.locator('#run').is_disabled()
 page.locator('#search').fill('');page.locator('#category').select_option('01');page.locator('.pick').nth(4).click()
 for w,h in [(230,240),(340,540),(650,540)]:
  page.set_viewport_size({'width':w,'height':h});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');
 page.set_viewport_size({'width':340,'height':540});page.screenshot(path=str(root/'panel-preview.png'));assert not errors,errors
 print('PASS: list, search, favorites persistence, category, mock dispatch, recent, destructive action cancel, empty state, width overflow, no JS errors')
 b.close()
