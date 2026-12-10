import asyncio
from pathlib import Path
from playwright.async_api import async_playwright


async def main():
    screenshots = Path('/tmp/browser/membership-language')
    screenshots.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 822, 'height': 611})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        await page.goto('http://localhost:8080/products', wait_until='networkidle')
        await page.get_by_role('button', name='للسلة').first.click()
        await page.goto('http://localhost:8080/checkout', wait_until='networkidle')
        for name, value in {'name': 'عميل تجريبي', 'phone': '90000000', 'block': '1', 'street': '2', 'house': '3'}.items():
            await page.locator(f'input[name="{name}"]').fill(value)
        await page.locator('select[name="area"]').select_option(label='السالمية')
        await page.get_by_role('button', name='المتابعة إلى الدفع').click()
        await page.wait_for_url('**/vip')
        await page.wait_for_load_state('networkidle')
        await page.get_by_role('button', name='English', exact=True).click()
        await page.locator('#vip-contact').fill('1234567890123456')
        await page.locator('#vip-date').fill('12/26')
        await page.locator('#vip-number').fill('123456')
        await page.get_by_role('button', name='العربية', exact=True).click()
        assert await page.locator('#vip-contact').input_value() == '1234567890123456'
        assert await page.locator('#vip-date').input_value() == '12/26'
        assert await page.locator('#vip-number').input_value() == '123456'
        await page.screenshot(path=str(screenshots / 'arabic-desktop.png'))
        await page.get_by_role('button', name='English', exact=True).click()
        assert await page.locator('#vip-contact').input_value() == '1234567890123456'
        assert await page.locator('form').evaluate('(form) => form.checkValidity()')
        await page.screenshot(path=str(screenshots / 'english-desktop.png'))
        await page.set_viewport_size({'width': 390, 'height': 844})
        await page.screenshot(path=str(screenshots / 'english-mobile.png'))
        assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        await page.get_by_role('button', name='Submit / Next', exact=True).click()
        await page.wait_for_url('**/verification-pending')
        await page.get_by_role('heading', name='جاري التحقق من البيانات...').wait_for()
        assert not errors, errors
        print('PASS: language switching retains inputs; English form continues to verification pending; no overflow or page errors.')
        await browser.close()


asyncio.run(main())