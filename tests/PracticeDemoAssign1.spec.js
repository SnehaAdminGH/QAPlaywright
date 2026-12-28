const {test, expect} = require('@playwright/test'); // import test module

test('Practice Event page',async function({page}) // ({browser})=>
{

    //Step 1 — Login
    const BASE_URL = "https://eventhub.rahulshettyacademy.com/login";
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.locator("[href*='/register']").click();
    await page.getByPlaceholder("you@email.com").fill("Ms126@gmail.com");
    await page.getByPlaceholder("Min 8 chars, uppercase, number & symbol").fill("Sneha@123");
    await page.getByPlaceholder("Repeat your password").fill("Sneha@123");
    await page.locator("#register-btn").click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByText("EventHub").first()).toBeVisible({ timeout: 90000 });


    //Step 2 — Create a new event
    await page.getByText("Admin").click();
    await page.locator("[href='/admin/events']").first().click();
    const txt = "sneha's Event";
    await page.locator("#event-title-input").fill(txt);
    await page.getByPlaceholder("Describe the event…").fill("Practice events creation");
    await page.locator("#city").fill("pune");
    await page.getByLabel('Venue').fill('Pune Office');
    await page.getByLabel('Event Date & Time').fill('2026-12-15T10:30');
    await page.getByLabel("Price ($)").fill("1001");
    await page.getByLabel("Total Seats").fill("50");
    await page.locator("#add-event-btn").click();
    await expect(page.getByText("Event created!")).toBeVisible();


    //Step 3 — Find the event card and capture seats
    await page.locator('[data-testid="nav-events"]').click();
    const eventCards = page.locator('[data-testid="event-card"]');
    await expect(eventCards.first()).toBeVisible();
    const matchedCard = eventCards.filter({hasText:txt});
    await expect(matchedCard).toBeVisible({ timeout: 5000 });
    const seatText = await matchedCard.locator('text=/seat/i').innerText();
    const seatsBeforeBooking = parseInt(seatText.match(/\d+/)[0], 10);
    console.log('Seats before booking:', seatsBeforeBooking);

    //Step 4 — Start booking
    await matchedCard.locator('[data-testid="book-now-btn"]').click();

    //Step 5 — Fill booking form
    await page.locator("#customerName").fill("sneha");
    await page.locator("#customer-email").fill("sneha@gmail.com");
    await page.getByPlaceholder("+91 98765 43210").fill("9284279839");
    await page.locator(".confirm-booking-btn").click();

    //Step 6 — Verify booking confirmation
    await expect(page.getByText("Booking Confirmed! 🎉")).toBeVisible();
    const refElement = await page.locator(".booking-ref").first();
    await expect(refElement).toBeVisible();
    const BookingRefNum = (await refElement.innerText()).trim();
    console.log('Booking Reference:',BookingRefNum);


    //Step 7 — Verify in My Bookings
    await page.locator("#nav-bookings").click();
   // await expect(page).toHaveURL(`${BASE_URL}/bookings`);
    const bookingCards = page.locator('#booking-card');
    const count = await bookingCards.count();
    console.log('Booking cards found:', count);
    await expect(page.locator('#booking-card').first()).toBeVisible();
    const matchingCard1 = bookingCards.filter({ has: page.locator('.booking-ref', { hasText: BookingRefNum }) });
    
    //const matchedCard1 = bookingCards.locator(".booking-ref").filter({hasText: BookingRefNum});
    await expect(matchingCard1).toBeVisible();
    await expect(matchingCard1).toContainText(txt);

});