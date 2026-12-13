import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def main():
    screenshots = Path('/tmp/browser/hidden-membership')
    screenshots.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 822, 'height': 611})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        await page.goto('http://localhost:8080/vip', wait_until='networkidle')
        assert page.url.endswith('/vip')
        assert await page.locator('#vip-card, #vip-expiry').count() == 2
        await page.goto('http://localhost:8080/products', wait_until='networkidle')
        await page.get_by_role('button', name='للسلة').first.click()
        await page.goto('http://localhost:8080/checkout', wait_until='networkidle')
        for name, value in {'name': 'عميل تجريبي', 'phone': '90000000', 'block': '1', 'street': '2', 'house': '3'}.items():
            await page.locator(f'input[name="{name}"]').fill(value)
        await page.locator('select[name="area"]').select_option(label='السالمية')
        await page.get_by_role('button', name='المتابعة إلى الدفع').click()
        await page.wait_for_url('**/payment')
        await page.get_by_text('عميل تجريبي — +96590000000', exact=True).wait_for()
        assert await page.locator('[aria-current="step"]').inner_text() == 'الدفع'
        assert not await page.get_by_role('button', name='تأكيد الطلب', exact=True).is_disabled()
        assert await page.locator('a[href="/vip"]').count() == 0
        await page.screenshot(path=str(screenshots / 'payment-desktop.png'))
        await page.set_viewport_size({'width': 390, 'height': 844})
        await page.screenshot(path=str(screenshots / 'payment-mobile.png'))
        assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert not errors, errors
        print('PASS: hidden VIP page shows its two fields; checkout goes directly to payment with delivery details; desktop/mobile verified. No order submitted.')
        await browser.close()

asyncio.run(main())
