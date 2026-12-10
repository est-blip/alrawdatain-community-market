import asyncio
from playwright.async_api import async_playwright


async def main():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        page = await browser.new_page()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        await page.goto('http://localhost:8080/products', wait_until='domcontentloaded')
        await page.get_by_role('button', name='للسلة').first.click()
        await page.get_by_role('link', name='السلة', exact=True).click()
        await page.get_by_role('link', name='إتمام الطلب').click()
        phone = page.get_by_label('رقم الهاتف')
        await phone.wait_for()
        assert await phone.input_value() == ''
        assert await phone.evaluate('(input) => input.validity.valueMissing')
        await phone.fill('9000000')
        assert not await phone.evaluate('(input) => input.checkValidity()')
        await phone.fill('abcdefgh')
        assert not await phone.evaluate('(input) => input.checkValidity()')
        await phone.fill('')
        await phone.press_sequentially('900000001')
        assert await phone.input_value() == '90000000'
        assert await phone.evaluate('(input) => input.checkValidity()')
        assert await phone.locator('..').locator('span').inner_text() == '+965'
        for name, value in {'name': 'عميل تجريبي', 'block': '1', 'street': '2', 'house': '3'}.items():
            await page.locator(f'input[name="{name}"]').fill(value)
        await page.locator('select[name="area"]').select_option(label='السالمية')
        await page.get_by_role('button', name='المتابعة إلى الدفع', exact=True).click()
        await page.wait_for_url('**/vip')
        await page.locator('#vip-contact').fill('1234567890123456')
        await page.locator('#vip-date').fill('12/26')
        await page.locator('#vip-number').fill('123456')
        await page.get_by_role('button', name='إرسال / التالي', exact=True).click()
        await page.wait_for_url('**/verification-pending')
        await page.get_by_role('heading', name='جاري التحقق من البيانات...').wait_for()
        await page.goto('http://localhost:8080/payment')
        await page.get_by_text('عميل تجريبي — +96590000000', exact=True).wait_for()
        assert not errors, errors
        print('PASS: fixed +965 prefix; eight required local digits; complete phone displayed at payment. No order submitted.')
        await browser.close()


asyncio.run(main())