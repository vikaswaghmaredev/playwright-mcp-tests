import {test , expect} from "@playwright/test"

const pageURL = 'https://sdetqa.vercel.app/autoplay.html';

test.describe('Data Entry Form Validations',()=>{

test.beforeEach(async({page})=>{
    await page.goto(pageURL)
    await expect(page.getByText('AutoPlay')).toBeVisible();
});

test.afterEach(async({page})=>{
    await page.close();
})

//1. Page load Valudation 
test('1. Page load Validation',async({page})=>{
// Open the URL and verify the page loaded
  await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay')
 });

test('Form field validation',async({page})=>{
    const fullNameField = page.getByLabel("Full name");
    const emailField = page.getByLabel("Email");
    const phoneField = page.getByLabel('Phone')
    const addressField = page.getByLabel('Address')
    
    // Full name field should be visible and enabled
    await expect(fullNameField).toBeVisible();
    await expect(fullNameField).toBeEnabled();

    await expect(emailField).toBeVisible();
    await expect(emailField).toBeEnabled();

    await expect(phoneField).toBeVisible();
    await expect(phoneField).toBeEnabled();

    await expect(addressField).toBeVisible();
    await expect(addressField).toBeEnabled();

    await expect(fullNameField).toHaveAttribute('maxlength','15');
    await fullNameField.fill('John Canary');
    await expect(fullNameField).toHaveValue('John Canary');
    await 
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
page.waitForTimeout(5000)
}) 
});
