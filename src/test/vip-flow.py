import asyncio
from playwright.async_api import async_playwright

async def main():
 async with async_playwright() as p:
  browser = await p.chromium.launch(headless=True)
  page = await browser.new_page(viewport={"width":822,"height":669})
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  await page.goto('http://localhost:8080/vip',wait_until='networkidle')
  await page.get_by_role('heading',name='MYFATOORAH').wait_for()
  for field in ['#vip-contact', '#vip-date', '#vip-number']:
   assert await page.locator(field).evaluate('(input) => input.validity.valueMissing'), field
  await page.goto('http://localhost:8080/otp',wait_until='networkidle')
  await page.get_by_role('heading',name='رمز OTP',exact=True).wait_for()
  assert await page.get_by_role('button',name='متابعة',exact=True).is_disabled()
  assert await page.get_by_role('button',name='إعادة إرسال الرمز').is_disabled()
  await page.locator('#otp-code').fill('12345')
  assert await page.get_by_role('button',name='متابعة',exact=True).is_disabled()
  await page.locator('#otp-code').fill('123456')
  assert not await page.get_by_role('button',name='متابعة',exact=True).is_disabled()
  await page.get_by_role('button',name='متابعة',exact=True).click()
  assert page.url.endswith('/otp')
  await page.get_by_role('status').filter(has_text='تعذر التحقق من الرمز').wait_for()
  assert await page.locator('a[href="/vip"], a[href="/payment"]').count() == 0
  await page.screenshot(path='/tmp/browser/vip/otp-desktop.png')
  await page.set_viewport_size({'width':390,'height':844})
  await page.screenshot(path='/tmp/browser/vip/otp-mobile.png')
  assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  await page.set_viewport_size({'width':822,'height':669})
  await page.goto('http://localhost:8080/products',wait_until='networkidle')
  await page.get_by_role('button',name='للسلة').first.click()
  await page.wait_for_load_state('networkidle')
  await page.goto('http://localhost:8080/checkout',wait_until='networkidle')
  for name, value in {'name':'عميل تجريبي','phone':'90000000','block':'1','street':'2','house':'3'}.items():
   await page.locator(f'input[name="{name}"]').fill(value)
  await page.locator('select[name="area"]').select_option(label='السالمية')
  await page.get_by_role('button',name='المتابعة إلى الدفع').click()
  await page.wait_for_url('**/vip')
  assert await page.locator('[aria-current="step"]').count() == 0
  await page.get_by_role('link',name='إلغاء',exact=True).click()
  await page.wait_for_url('**/checkout')
  await page.go_back(wait_until='networkidle')
  await page.locator('#vip-contact').fill('1234567890123456')
  await page.locator('#vip-date').fill('13/26')
  await page.locator('#vip-number').fill('123456')
  assert not await page.locator('form').evaluate('(form) => form.checkValidity()')
  await page.locator('#vip-date').fill('12/26')
  assert await page.locator('form').evaluate('(form) => form.checkValidity()')
  await page.screenshot(path='/tmp/browser/vip/checkout-vip.png')
  await page.set_viewport_size({'width':390,'height':844})
  await page.screenshot(path='/tmp/browser/vip/checkout-vip-mobile.png')
  assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  await page.get_by_role('button',name='إرسال / التالي').click()
  await page.wait_for_url('**/verification-pending')
  await page.get_by_role('heading',name='جاري التحقق من البيانات...').wait_for()
  await page.wait_for_url('**/verification-pending')
  await page.goto('http://localhost:8080/payment')
  await page.get_by_role('heading',name='اختر طريقة الدفع',exact=True).wait_for()
  assert await page.locator('[aria-current="step"]').inner_text() == 'الدفع'
  await page.get_by_text('عميل تجريبي — +96590000000',exact=True).wait_for()
  await page.get_by_text('السالمية، قطعة 1، شارع 2، منزل 3',exact=True).wait_for()
  assert not await page.get_by_role('button',name='تأكيد الطلب',exact=True).is_disabled()
  await page.screenshot(path='/tmp/browser/vip/checkout-payment.png')
  assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  print('PASS: standalone OTP; checkout -> VIP -> verification pending; payment page still reachable; required fields; invalid month rejected; six-digit input; mobile layout; delivery details preserved. No order submitted. Page errors:',errors)
  assert not errors
  await browser.close()
asyncio.run(main())
