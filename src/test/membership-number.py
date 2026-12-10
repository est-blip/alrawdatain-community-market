import asyncio
from playwright.async_api import async_playwright


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        await page.goto('http://localhost:8080/vip', wait_until='networkidle')
        field = page.locator('#vip-contact')
        # Validate actual user input, including values injected past maxlength.
        for value, valid in [
            ('', False),
            ('123456789012345', False),
            ('1234567890123456', True),
            ('0000000000000001', True),
            ('12345678901234567', False),
            ('123456789012345a', False),
        ]:
            await field.evaluate('(input, value) => { input.value = value; }', value)
            assert await field.evaluate('(input) => input.checkValidity()') == valid
        await field.fill('')
        await field.press_sequentially('12345678901234567')
        assert await field.input_value() == '1234567890123456'
        print('PASS: membership number requires exactly 16 digits and limits typing to 16.')
        await browser.close()


asyncio.run(main())