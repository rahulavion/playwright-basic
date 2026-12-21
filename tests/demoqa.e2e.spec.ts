import { test, expect } from '../fixtures/api';
import { DemoLoginPage } from '../pages/demoqa/DemoLoginPage';
import { ProfilePage } from '../pages/demoqa/ProfilePage';


test('login page opens and shows fields', async ({ page }) => {
  const loginPage = new DemoLoginPage(page);
  await loginPage.goto();

  await expect(loginPage.userName).toBeVisible();
  await expect(loginPage.password).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
});

test('Add a book to the user via API and check in UI', async ({page, accountClient, booksClient, authUser}) => {
  const res = await booksClient.getAll();
  const { books } = await res.json();
  const isbn = books[0].isbn;
  const author = books[0].author;


  const addRes = await booksClient.addBookToUser(authUser.userId, isbn, authUser.token);
  expect(addRes.status()).toBe(201);

  const loginPage = new DemoLoginPage(page);
  const profilePage = new ProfilePage(page);
  await loginPage.goto();
  await loginPage.login(authUser.userName, 'Test@12345');
  await profilePage.checkBookPresent(author);
});