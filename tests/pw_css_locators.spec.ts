import {test , expect} from '@playwright/test';

test.describe('Css Selectors', ()=>{
const URL = "https://demowebshop.tricentis.com/";

test.beforeEach(async({page})=>{
   await page.goto(URL)
})

test.afterEach(async({page})=>{
  await page.close()
})

test('CSS locators',async({page})=>{

  // await page.goto(URL) 
        //   tag with id
  const searchBox = page.locator('#small-searchterms')
  searchBox.fill('14.1-inch Laptop')

  await page.locator('[value="Search"]').click();
  await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop')
  //clicking on search button used 'T
  // await page.close()
})

test('CSS with class',async({page})=>{
  // await page.goto(URL) 
  const searchWithClass = page.locator('.search-box-text')
  searchWithClass.fill('14.1-inch Laptop')
  await page.locator('[value="Search"]').click();
  await page.waitForTimeout(5000)
  await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop')
  //clicking on search button used 'T
  await page.close()
})

test('CSS with Attribute',async({page})=>{
  // await page.goto(URL) 
  const searchAttribute = page.locator('[value="Search store"][name="q"]')
  searchAttribute.fill('14.1-inch Laptop')
  await page.locator('[value="Search"]').click();
  await page.waitForTimeout(5000)
  await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop')
  //clicking on search button used 'T
  await page.close()
})

test('Css with Class+Attribute',async({page})=>{
  // await page.goto('https://demowebshop.tricentis.com/')
  const searchClassAttribute = page.locator('.search-box-text[value="Search store"][name="q"]')
  searchClassAttribute.fill('14.1-inch Laptop')
  await page.locator('[value="Search"]').click();
  await page.waitForTimeout(5000)
  await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop')
  //clicking on search button used 'T
  // await page.close()
})

// ==============
//  Advanced
// =============
// [attribute*='partial'] -> Selects elements where attribute contains a partial value.
test('Contains using "*"',async({page})=>{
  const searchBox = page.locator('[id*="searchterms"]')
  await searchBox.fill("14.1-inch Laptop")

  await page.locator('[value="Search"]').click(); //click on search button used tag
  await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop');

  })
// [attribute^='start] -> Selects elements where attribute starts with a value
  test('Starts with using ^',async({page})=>{
  //  await page.goto(URL)
   const searchBox = page.locator('[id^="small"]')
  await searchBox.fill("14.1-inch Laptop")

  await page.locator('[value="Search"]').click(); //click on search button used tag
  await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop');
  })
  //[attribute$='end'] -> Selects elements where attribute ends with a value
  
  test('Ends with using $',async({page})=>{
  const searchBox = page.locator('[id$="terms"]')
  await searchBox.fill("14.1-inch Laptop")

  await page.locator('[value="Search"]').click(); //click on search button used tag
  await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop');
  })

  // Child Selector (parent > child)
  // Element is a direct child
  test('Child selector using >',async({page})=>{
  const searchBox = page.locator('form > input').nth(0);
  await searchBox.fill("14.1-inch Laptop")
  await page.locator('[value="Search"]').click(); //click on search button used tag
  await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop');
  })

  //Descendant Selector (parent child)
  // Element can be anywhere isndie parent 
  test('Descendant selector using SPACE',async({page})=>{
  const searchBox = page.locator('form input').nth(0);
  await searchBox.fill("14.1-inch Laptop")
  await page.locator('[value="Search"]').click(); //click on search button used tag
  await expect(page.locator('h2[class="product-title"] a')).toHaveText('14.1-inch Laptop');
  })
})