import { test, expect } from '@playwright/test';

// Slows down every Playwright action in this file by 500ms
test.use({
  launchOptions: { slowMo: 500 },
});

test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');

  await page.getByRole('textbox', { name: 'First Name' }).fill('Rahul');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Jha');
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('email@gmail.com');

  await page.getByRole('radio', { name: 'Male', exact: true }).check();

  await page.getByRole('textbox', { name: 'Mobile Number' }).fill('8668423234');
  
  const dob = page.locator('#dateOfBirthInput');
  await dob.click();
  await dob.press('ControlOrMeta+A');
  await dob.pressSequentially('21 Aug 2007');
  await dob.press('Enter');
  await expect(dob).toHaveValue('21 Aug 2007'); 

  await page.locator('#subjectsInput').fill('Indi');
  await page.getByRole('option', { name: 'Hindi' }).click();


  await page.getByRole('checkbox', { name: 'Sports' }).check();
  await page.getByRole('checkbox', { name: 'Reading' }).check();

  await page.getByRole('button', { name: 'Choose File' }).setInputFiles('tests/two.png');
  await page.getByRole('textbox', { name: 'Current Address' }).fill('4, Thiyafi msm, erode');
  await page.locator('#react-select-3-input').click();
  await page.getByRole('option', { name: 'Uttar Pradesh' }).click();
  await page.locator('#react-select-4-input').click();
  await page.getByRole('option', { name: 'Lucknow' }).click();
  await page.getByRole('button', { name: 'Submit' }).click();


  const modal = await page.getByRole('dialog');
  await expect(modal).toBeVisible();

  await expect(page.getByRole('button', {name: 'Close' })).toBeVisible();
});