import{test , expect} from "@playwright/test";
//test and expect are two functions in  playwright
//()=>{} Arrow function
//test parameters will take two parameters:
// 1) Title 2) async 
test("Playwright locators",async({page})=>{
  await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app.html")
  const projectLink=page.getByRole('link',{'name':'Projects'})
  await expect(projectLink).toBeVisible();
  const signInButton=page.getByRole('button',{'name':'Sign In'})
  await expect(signInButton).toBeVisible();
  await signInButton.click();

  // const welcomeText= page.getByText('Welcome, John! 👋');
  const welcomeText=page.getByText('Welcome, John! 👋',{exact:true});
  await expect(welcomeText).toBeVisible();
   
  const firstNameField=page.getByLabel('First Name');
  await expect(firstNameField).toBeVisible();
  await firstNameField.fill('vikas');

  const placeHolder=page.getByPlaceholder('Search tests...');
  await expect(placeHolder).toBeVisible();
  await placeHolder.fill('vikaswaghmare');

  await expect(page.getByAltText('Playwright logo')).toBeVisible();

  const pageTitle=page.getByTitle('Total test runs')
  await expect(pageTitle).toBeVisible();
  expect
  await expect(pageTitle).toHaveText('4,821Total Runs')
  await expect(pageTitle).toContainText('4,821')

  const testID=page.getByTestId('add-to-cart-starter')
  await expect(testID).toBeVisible();
  
})