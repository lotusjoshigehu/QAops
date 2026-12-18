// change the price of apple from 345 to 450

const test=require('@playwright/test')
const ExcelJs= require('exceljs')


async function writeExcel(searchText,replaceText,change,filepath)
{

// import workbook class from exceljs 
const workbook =new ExcelJs.Workbook()//holding collection of sheet

//provide the path
await workbook.xlsx.readFile(filepath)
//open sheet1 on workbook
const worksheet=workbook.getWorksheet('Sheet1')

//call this function
const output= await readExcel(worksheet,searchText)


// change Green to Blue
const cell=worksheet.getCell(output.row,output.col+change.colChange)
cell.value=replaceText
console.log(cell.value)

// save the file
await workbook.xlsx.writeFile(filepath)


}


async function readExcel(worksheet,searchText)
{

let output={row:-1,col:-1}
worksheet.eachRow((row,rowNo)=>
{
    row.eachCell((cell,colNo)=>
    {
        if(cell.value===searchText)
        {
            output.row=rowNo
            output.col=colNo
        }
    })
})

return output


}


test(" excel test",async({page})=>
{

    await page.goto("https://rahulshettyacademy.com/upload-download-test/")

    //wait for download
    const downloadPromise=page.waitForEvent("download")
    await page.getByRole("button",{name:"Download"}).click()
    const download=await downloadPromise
    await download.saveAs("C://Users/hp/Downloads/download.xlsx")
    await writeExcel("Mango",350,{rowChange:0,colChange:2},"C://Users/hp/Downloads/download.xlsx")//call the writeExcel  function
    await page.locator("#fileinput").click()
    await page.locator("#fileinput").setInputFiles("C://Users/hp/Downloads/download.xlsx")//chose file

})