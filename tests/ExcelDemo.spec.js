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

async function ExcelTest(searchText,change) {
  const workbook = new ExcelJs.Workbook();
  await workbook.xlsx.readFile('C:\\Users\\Admin\\Downloads\\download.xlsx')
  const worksheet = workbook.getWorksheet('Sheet1');

 const output = await readExcel(worksheet,searchText);


  const cell = worksheet.getCell(output.row,output.column+change.colChange);
  cell.value = '325';

  await workbook.xlsx.writeFile('C:\\Users\\Admin\\Downloads\\download.xlsx');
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



test("Upload download excel",async ({page})=>{

  await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
  const downloadPromise=page.waitForEvent("download");
  await page.getByRole('button',{name:'Download'}).click();
  await downloadPromise;

  ExcelTest("Mango",{rowChange:0,colChange:2});
  await page.locator("#fileinput").click();
  await page.locator("#fileinput").setInputFiles('C:\\Users\\Admin\\Downloads\\download.xlsx');



})