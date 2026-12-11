// xpath
// 1 Absoulte xpath (Full Xpath) -Not recomended
// 2 Relative Xpath (partial Xpath) //with Single attribute
import {test , expect} from "@playwright/test"

test.beforeEach('',async({page})=>{
await page.goto('https://demowebshop.tricentis.com/')
})

test.afterEach(async({page})=>{
    await page.close();
})

test('Xpath demo with playwright',async({page})=>{
  
  const logo = page.locator('')
//   Absolute Xpath (Full Xpath) - Not recomended
//   2. Relative Xpath (Partial Xpath) // with Single attributes
//  Syntax 
})

test('Relative xpath',async({page})=>{
    // Xpath with contains
    const logo = page.locator('//img[@alt="Tricentis Demo Web Shop"]')
    await expect(logo).toBeVisible();

    let products = page.locator('//h2//a[contains(@href,"computer")]')
    const productCount = await products.count()
    console.log("Prducts :",productCount)
    expect(productCount).toBeGreaterThan(0)
    
    console.log(await products.allTextContents())
    console.log(await products.nth(0).textContent())
    console.log(await products.first().textContent())
    console.log(products.last().textContent())

    await products.nth(0).click();
    await page.goBack();
    // await products.click();
    
//  Start with
    let product = await page.locator("//h2//a[starts-with(@href,'/build')]")
    const count = await product.count()
    console.log("count of products : ",count)

    //text
    let registerTab = page.locator('//a[text()="Register"]') 
    await expect(registerTab).toBeVisible()

    // last
    const whishList = await page.locator("//div[@class='column my-account']//li[last()]").textContent();
    expect(whishList).toBe('Wishlist')

    const addresses = await page.locator("//div[@class='column my-account']//li[position()=3]").textContent()
    expect(addresses).toBe('Addresses')
    

})
