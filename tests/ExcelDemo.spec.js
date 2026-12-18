const ExcelJs = require('exceljs');
const {test,expect} = require('@playwright/test');

/*
const workbook = new ExcelJs.Workbook();
workbook.xlsx.readFile('C:\\Users\\Admin\\Downloads\\download.xlsx').then(function () {
  const worksheet = workbook.getWorksheet('Sheet1');
  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      console.log(cell.value);
    });
  });
});
*/

async function ExcelTest(filePath,searchText,change) {
  const workbook = new ExcelJs.Workbook();
  await workbook.xlsx.readFile(filePath)
  const worksheet = workbook.getWorksheet('Sheet1');

 const output = await readExcel(worksheet,searchText);


  const cell = worksheet.getCell(output.row,output.column+change.colChange);
  cell.value = '325';

  await workbook.xlsx.writeFile(filePath);
}


async function readExcel(worksheet,searchText) {
    let output = {row:-1,column:-1};
    worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if(cell.value === searchText){
        output.row=rowNumber;
        output.column=colNumber;
      }
    });
  });
  return output;
}



test("Upload download excel",async ({page},testInfo)=>{
  const searchText = "Mango";
  await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
  const downloadPromise=page.waitForEvent("download");
  await page.getByRole('button',{name:'Download'}).click();
  const download=await downloadPromise;
  const filePath=testInfo.outputPath(download.suggestedFilename());
  await download.saveAs(filePath);

  await ExcelTest(filePath,searchText,{rowChange:0,colChange:2});
  await page.locator("#fileinput").setInputFiles(filePath);
  const textLocator= page.getByText(searchText);
  const desiedRow= page.getByRole('row').filter({has :textLocator});
  await expect(desiedRow.locator('#cell-4-undefined')).toContainText('325');
})