class DashboardPage{
    constructor({page}){
       this.page = page;
       this.products = page.locator('.card-body');
       this.titles = page.locator('.card-body b');
       this.cart = page.locator("[routerlink*='cart']");

    }

    async searchProduct(){
        //await page.waitForLoadState('networkidle');
            
            const allTitles = await this.titles.allTextContents();
            console.log(allTitles);
        
            const count = await this.products.count();
            for(let i=0;i<count;i++){
                if(await this.products.nth(i).locator('b').textContent() === 'ZARA COAT 3'){
                    await this.products.nth(i).locator('text= Add To Cart').click();
                    break;
                }
            }
        

    }

    async navigateToCart(){
          await this.cart.click();
          await this.page.locator('div li').first().waitFor();


    }



}
module.exports ={DashboardPage};