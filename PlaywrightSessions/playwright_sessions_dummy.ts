/*

A package - Module

A package is collection of .ts files
A .ts file is a collection of classes
A class is colletion of methods
A method is a collection of lines of code

Syntax

*/

const gVar = 40

class TypescriptSessions{

    iVar = 20

    static sVar = 30

    public M1(){
        const obj1 = new TypescriptSessions()
        console.log("This is a print statement in typescript")
        console.log(obj1.iVar)
        console.log(TypescriptSessions.sVar)
        console.log(gVar)
    }

    public M2(){
        const lVar: number = 10   
        //Initlization    -    local variable
        console.log(lVar)
        console.log(gVar)
    }

    public M3(){
        console.log(gVar)
    }

    public dataTypes(){
        const num_dt: number = 10
        const flag: boolean = true
        const string_dt: string = "This is a strin gin ts"
        const null_dt: null = null
        const undefined_dt: undefined = undefined

    }

    public conditional_statements(){
        const a=10
        const b=20
        const c=30

        if(a>b){
            console.log("Condition 1")
        }
    }

    public arrays(){
        const arr1: number[] = [24, 22, 20, 29, 28]
        const arr2 = [1, 2, 3, 4]
        const arr3 = [3, 2, [8, 9], 10]

        console.log(arr1)

        console.log(arr1[4])

        console.log(arr1.map(val=>val*10))

        console.log(arr2.reduce((sumVal, val)=>sumVal+val, 0))
        
        console.log(arr1.map(val=>val*arr2.reduce((sumVal, val)=>sumVal+val, 0)))

        console.log(arr1.filter(val=>val>22))

        console.log(arr1.concat(arr2))
        const retArr = [...arr1, ...arr2]
        console.log(retArr)

        console.log(arr1.slice(1,3))
        console.log(arr3.flat())

        console.log(arr1.flatMap(val=>val*10))

        arr1.forEach((val, index, arr1)=>console.log(val, index, arr1.length))

        console.log(arr1.every(val=>val>24))

        console.log(arr1.some(val=>val>24))

        console.log(arr1.find(val=>val!=24))

        console.log(arr1.findIndex(val=>val!=24))

        console.log(arr1.includes(34))
        console.log(arr1)
        
        console.log(arr1)
        console.log(arr1.splice(1, 3, 34, 36, 39, 33))
        console.log(arr1)

        console.log(arr1.join(",  "))

        console.log(arr1.sort((a,b)=>a-b))
        console.log(arr1.sort((a,b)=>b-a))

        console.log(arr1.push(30))
        console.log(arr1.length)
        console.log(arr1)

        console.log(arr1.pop())
        console.log(arr1.length)
        console.log(arr1)
    }

    public object_demo(){
        interface employeeInfo{
            empId: number,
            empName: string,
            empDept: string,
            salary: number
        }

        const employeeOne: employeeInfo = {
            empId: 1001,
            empName: "Playwright",
            empDept: "HR",
            salary: 30000
        }

        const employeeTwo: employeeInfo = {
            empId: 1002,
            empName: "Automation",
            empDept: "IT",
            salary: 50000
        }

        console.log(employeeTwo)

        console.log(employeeTwo.empName)

        interface employeeInfo{
            Location?: string
        }

        employeeOne.Location="Hyderabad"
        console.log(employeeOne)

        type eomployeeCard = Pick<employeeInfo, 'empId' | 'empName'>

        const employeeOnecard: eomployeeCard = {
            empId: 1001,
            empName: "Playwright",
            //Location: "Hyderabad"
        }

        console.log(employeeOnecard)
    }

    public tupleDemo(){

        type tupleType = [number, string, boolean]
        type arrayType = (number | string | boolean)[]

        const t1: tupleType = [1234, "Playwright", true]
        const t2: tupleType = [1235, "Typescript", false]

        console.log(t1.concat(t2))
        
        console.log(t1.join(", "))

        console.log(t1.findIndex((item) => {
            return typeof item === 'boolean' && item === true
        }))

        console.log(t1.find((item) => {
            return typeof item === 'boolean' && item === true
        }))

        const set1 = new Set()
        const set2 = ([1234, "Playwright", true, 10.25]) 

        set1.add(1235)
        set1.add("Typescript")
        set1.add(true)
        set1.add(25.36)

        console.log(set1)

        console.log(Array.from(set1.keys()))

        console.log(set1.keys())

        console.log(set1.forEach((value)=>console.log(value)))
        
        for(const key of set1.keys()){
            console.log(key)
        }

        console.log(set1.entries())

        const m2 = new Map<number | string | boolean, string | number>();
        const m1 = new Map()
        
        m1.set(1234, "Playwright")
        m1.set("Typescript", "Playwright")
        m1.set(true, 2345)
        m1.set(1235, "Javascript")

        m2.set(1234, "Playwright")
        m2.set("Typescript", "Playwright")
        m2.set(true, 2345)
        m2.set(1235, "Javascript")


        console.log(m1.get(1))
        console.log(m1.get(2345))

        console.log(m1.forEach((key, value)=> console.log(`Key values are ${m1.get(key)} and the value is ${m1.get(value)}`)))

        console.log(m1.forEach((key, value)=> console.log(`Key values are ${m2.get(key)} and the value is ${m2.get(value)}`)))


    }


}

class ClassTwo{
    public F1(){
        console.log(gVar)
    }
}

/* ============== Code for understanding types ======================

import { test, expect } from '@playwright/test';

// 1. Define the shape of your raw test data
type UserData = {
  username: string;
  email: string;
  accountType: 'admin' | 'standard';
};

// 2. Use Mapped Types with Key Remapping to create a "Provider" interface
// This transforms 'username' into 'getUsername(): string'
type UserProvider = {
  [P in keyof UserData as `get${Capitalize<string & P>}`]: () => UserData[P];
};

// 3. Implementation of the Provider
class TestUser implements UserProvider {
  constructor(private data: UserData) {}

  // TypeScript now forces us to implement these specific names
  getUsername = () => this.data.username;
  getEmail = () => this.data.email;
  getAccountType = () => this.data.accountType;
}

// 4. Usage in a Playwright Test
test('Verify profile with encapsulated data', async ({ page }) => {
  const rawData: UserData = { 
    username: 'QA_Automator', 
    email: 'test@example.com', 
    accountType: 'admin' 
  };
  
  const user = new TestUser(rawData);

  await page.goto('/profile');
  
  // Test scripts use formal getters, preventing direct access to the 'rawData' object
  await expect(page.locator('#display-name')).toHaveText(user.getUsername());
  await expect(page.locator('#display-email')).toHaveText(user.getEmail());
});


*/

const obj = new TypescriptSessions()
obj.M1()
const obj2 = new ClassTwo()
obj.M2()
obj2.F1()
console.log(obj.iVar)
obj.M3()
console.log(TypescriptSessions.sVar)
console.log("=========================")
obj.arrays()
console.log("=========================")
obj.object_demo()
console.log("=========================")
obj.tupleDemo()

class A{
    public print(){
        console.log("this is a print statement")
    }
}

class B{
    public callingFunc(){
        const obj4 = new A()
        obj4.print()
    }
}

class C{
    public display(){
        console.log("This is a display statement")
    }
}

class D extends C{
    public display(){
        console.log("This is another display statement")
    }
}

class E{
    public OL(value: number | string | boolean){
        return value
    }
}
class F{
    public OL<T>(value: T): T {
        return value
    }
}

const obj5 = new D()
obj5.display()
const obj6 = new  E()
obj6.OL(true)
obj6.OL(10)
obj6.OL("Plawright")

interface I1 {
    fb_login(): string
    fb_logout(): string
    fb_like(): string
    fb_share(): string
}

abstract class fbInterfaceClass implements I1 {
    public fb_login(): string{
        return "done"
    }
    public fb_logout(): string{
        return "done"
    }
    public fb_like(): string{
        return "done"
    }
    abstract fb_share(): string
}

class X{
    public A(){
        
    }

    protected B(){

    }

    private C(){

    }

    public callingFunc(){
        this.A()
        this.B()
        this.C()
    }
}

class Y extends X{
    public callingFunc2(){
        this.A()
        this.B()
    }
}

const obj9 = new X()
obj9.A()

const obj10 = new Y()
obj10.callingFunc2()


/*

import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { AdminPage } from './AdminPage';

export class POManager {
    private readonly page: Page;
    private _loginPage: LoginPage;
    private _adminPage: AdminPage;

    constructor(page: Page) {
        this.page = page;
        // Lazy-load instances or initialize here
        this._loginPage = new LoginPage(this.page);
        this._adminPage = new AdminPage(this.page);
    }

    // GETTERS: Provide the object reference to the test
    public get loginPage(): LoginPage {
        return this._loginPage;
    }

    public get adminPage(): AdminPage {
        return this._adminPage;
    }

    // SETTER (Optional): If you ever need to swap or reset a page object reference
    public set loginPage(customLoginPage: LoginPage) {
        this._loginPage = customLoginPage;
    }
}






import { test } from '@playwright/test';
import { POManager } from './POManager';

test('End-to-end doctor addition flow', async ({ page }) => {
    // Single object to manage all pages
    const poManager = new POManager(page);

    // Access individual pages through the manager's getters
    await poManager.loginPage.navigate();
    await poManager.loginPage.login('admin_user', 'password123');

    // Use the reference provided by the getter
    await poManager.adminPage.addDoctorFunc(
        'Dr. House', 
        'Diagnostics', 
        'Princeton', 
        'house@md.com', 
        '5550123'
    );
});

*/