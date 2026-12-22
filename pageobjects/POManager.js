const {LoginPage} =require('./LoginPage');
const {DashboardPage} =require('./DashboardPage');

class POManager{
    constructor({page}){
        this.page = page;
        this.loginPage = new LoginPage({page: this.page});
        this.dashboardPage = new DashboardPage({page: this.page});
    }

    getLoginPage(){
        return this.loginPage;
        
    }

    getDashboardPage(){
        return this.dashboardPage;
    }
}
    module.exports ={POManager};