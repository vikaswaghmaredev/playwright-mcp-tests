import {test, expect} from "@playwright/test";

/*
Playwright Locator Filters

1. Verify 'Add to Cart' for Product2
2. Count items not having "Out Of Stock"
3. Find  items with "In Stock"
4. 
*/
test.beforeEach(async({page})=>{
    await page.goto('https://sdetqa.vercel.app/filters_practice.html');
})

test('Verify "add to cart" for product2',async({page})=>{
//   await page.goto('https://sdetqa.vercel.app/filters_practice.html');
  const productPage=page.getByRole('listitem')
  .filter({hasText:'Product 2'})
  .getByRole('button',{name:'Add to cart'});
  
  await expect(productPage).toBeVisible();
  await productPage.click();
//   await page.close();

})

test('Count items not having out of stock',async({page})=>{
   const inStock=page.locator('.card').nth(1)
   .getByRole('listitem')
   .filter({hasNotText:'Out of stock'})
   
   await expect(inStock).toHaveCount(3)

})

test("Find items with inStock",async({page})=>{
  const inStockItems=
  page.getByRole('listitem')
  .filter({hasText:'In Stock'})

  await expect(inStockItems).toHaveCount(3)
})

test('Verify elements using data-testid',async({page})=>{
//   locate elements using test id
  const apple=page.getByTestId('apple');
  const banana=page.getByTestId('banana');
  const orange=page.getByTestId('orange');
//  Verify Visibility
  await expect(apple).toBeVisible();
  await expect(banana).toBeVisible();
  await expect(orange).toBeVisible();

// Verify Text Contain
await expect(apple).toContainText('apple');
await expect(banana).toContainText('banana');
await expect(orange).toContainText('orange');

})

test('Count all elements with ids',async({page})=>{
//    get all elements having data
   const testIdElement = page.locator('[data-testid]');
   const firstElement= testIdElement.first();
   const lastElement = testIdElement.last();
   const fourthElement = testIdElement.nth(3);

   console.log("fruits....",await firstElement.innerText(),await lastElement.innerText(),await fourthElement.innerText())
   await expect(testIdElement).toHaveCount(5)
})

// Chaining filter

test('Verify John using filters',async({page})=>{
  const sayGoodByBtn = page.getByRole('listitem')
  .filter({hasText:'John'})
  .getByRole('button',{name:'Say goodbye'})

  await expect(sayGoodByBtn).toBeVisible();
  await expect(sayGoodByBtn).toHaveText('Say goodbye')
})

test('Verify SayHello',async({page})=>{
  const sayHelloBtn = page.getByRole('listitem')
  .filter({hasText:'Mary'})
  .getByRole('button',{name:'Say hello'})
   
  await expect(sayHelloBtn).toBeVisible();
  await expect(sayHelloBtn).toHaveText('Say hello')
})

test('find buttons using multiple conditions',async({page})=>{
  // Find buttons that are both role="Button" and Have  title "Subscripe"
  const subscribeButtons = 
  page.getByRole('button').and(page.getByTitle('Subscribe', {exact:true}));
  // await expect(subscribeButtons).toBeVisible();
  console.log('Subscribe buttons to have count', await subscribeButtons.count())
  await expect(subscribeButtons).toHaveCount(2)
  await expect(subscribeButtons.first()).toBeVisible();
  await expect(subscribeButtons.first()).toHaveText('📬 Subscribe');
  await expect(subscribeButtons.last()).toHaveText('⭐ Subscribe (alt)');
})

// Multiple conditions
test('Find deatils Button with Done task',async({page})=>{
  const detailsBtn = page.getByRole('listitem')
  .filter({hasText:'done'})
  .getByRole('button',{name:'details'});

  // detailsBtn.first()
await expect(detailsBtn).toHaveCount(2)
})

test('Verify stock status counts',async({page})=>{
  const inStock = page.getByRole('listitem')
                 .filter({hasText:'In stock'})

  const outOfStock = page.getByRole('listitem')
                  .filter({hasText:'Out of stock'})  
 
  const inStockCount = await inStock.count()
  console.log('inStock :', await inStock.count())
  const outOfStockCount = await outOfStock.count()
  console.log('Out_Of_Stock :',await outOfStock.count())

  const totalCountOfAllStocks = inStockCount + outOfStockCount;
  console.log('totalCountOfAllStocks : ',totalCountOfAllStocks)
  await expect(inStock).toHaveCount(3);
  await expect(outOfStock).toHaveCount(2);
  await expect(totalCountOfAllStocks).toBe(5)

})

