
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
        //const 
    }

    /*
        Control statements
            2 TYPES
                Conditional
                Looping 
            Conditional statements:
                simple if
                if-else
                if-else-if
                nested if
            Looping 
                For loop
                While loop
                for in => Objects
                for of  => arrays
                do while
    */

    public conditional_statements(){
        const a: number=10
        const b: number=20
        const c=30

        if(a<b){
            console.log("Condition 1")
        }else if(b>c){
            console.log("Condition 2")
        }else if(c>a){
            console.log("Condition 3")
        }else{
            console.log("In Else")
        }
    }


    /*

        Write a program to print numbers from 10 to 20
        where 10 and 20 are inclusive
        skip 15 from output
        to stop printing when the value is greater than 18
    */

    public loops(){
        for(let indexVal=10;indexVal<=20;indexVal++){
            if(indexVal==15){
                continue
            }else{
                console.log(indexVal)
            }
        }
    }


    public loops1(){
        for(let indexVal=10;indexVal<=20;indexVal++){
            if(indexVal!=15){
                if(indexVal>18){
                    break
                }
                console.log(indexVal)
            }
        }
    }


    public whileLoop(){
        let indexVal=10
        while(indexVal<=20){
            if(indexVal>18){
                break
            }
            if(indexVal==15){
                indexVal++
            }
            console.log(indexVal)
            indexVal++
        }
    }

    public arraysDemo(){
        const arr1 = [23, 26, 29, 20, 22]
        const arr2 = [1, 2, 3, 4, 2, 6, 3, 7, 3]
        const arr3 = [18,12,[10,15], 13]

        console.log(arr1)

        console.log(arr1[3])

        console.log(arr2.map(val=>val*10))   //
        console.log(arr2)

        console.log(arr2.reduce((sumVal, val)=>sumVal+val, 0))

        console.log(arr2.map(val=>val*arr2.reduce((sumVal, val)=>sumVal+val, 0)))

        console.log(arr1.concat(arr2))
        console.log(...arr1, ...arr2)

        console.log(arr2.indexOf(3, 0))
        console.log(arr2.indexOf(3, arr2.indexOf(3, arr2.indexOf(3, arr2.indexOf(3))+1)+1))

        console.log(arr2.lastIndexOf(3))

        console.log(arr2.includes(6))

        console.log(arr3.flat())

        console.log(arr2)
        console.log(arr2.join(',_||'))

        console.log(arr2.length)   //5  return type = number,   return value = 5

        console.log(arr2.push(15))
        console.log(arr2)

        console.log(arr2.pop())
        console.log(arr2)

        console.log(arr2.sort((a,b)=>a-b))     //array     
        console.log(arr2)

        console.log(arr2.sort((a,b)=>b-a))
        console.log(arr2)

        console.log(arr1.at(3))
        
        for(const [index, value] of arr1.entries()){
            console.log(index, value)
        }

       // console.log(arr1.fill(10))
        console.log(arr1)

        console.log(arr1.filter((val=>val>23)))

        console.log(arr1.find((val=>val>23)))

        console.log(arr1.findLast((val=>val>23)))

        console.log(arr1.findIndex((val=>val>23)))

        console.log(arr1.findLastIndex((val=>val>23)))

        arr1.forEach(val=>console.log(val))

        for(let val of arr1.keys()){
            console.log(val)
        }
    }
    
    public stringsDemo(){
        const s1 = "This is a Strings in Typescripts"
        const s2 = "This is another string in typescript"
        const s3 = " "
        const s4  = "        This is a string with       spaces in between       "

        console.log(s1)

        //This is a String in Typescript
        console.log(s1.charAt(3))  //s

        console.log(s1.concat(s2))
        console.log(s1.concat(s3).concat(s2))
        console.log(s1+s3+s2)
        console.log(s1+" "+s2)
        console.log(s1+s3.concat(s2))
        console.log(s1+" ".concat(s2))
        console.log(s1.concat(" "+s2))
        console.log(s1.concat(s3+s2))

        console.log(s1.endsWith("script"))

        console.log(s1.indexOf("s"))   //3

        console.log(s1.length)

        console.log(s1.repeat(3))

        console.log(s1.replace('s', 'Z'))
        console.log(s1.replaceAll('s', 'Z'))

        console.log(s1.substring(3, 11))

        console.log(s1.split("s"))

        console.log(s1.startsWith("this"))

        console.log(s1.toLowerCase())
        console.log(s1.toUpperCase())
        console.log(s1.toLocaleLowerCase())
        console.log(s1.toLocaleUpperCase())

        console.log(s4)
        console.log(s4.trim())
        console.log(s4.trimStart())
        console.log(s4.trimEnd())

        // Your order is placed successfully. Order no is: FLIP3454325345
        
        /*
            Write a program to print your name in reverse order
            Write a program to print the count of each word in a string

            "This is a Strings in Typescripts"

            Output:
            is --> 2 times
            ri --> 2 times

        */
    }

    public objectsDemo(){
        interface employeeInfo {
            empId: number,
            empName: string,
            empDept: string,
            empSalary: number
        }

        const employeeOne: employeeInfo = {
            empId: 1001,
            empName: "Playwright",
            empDept: "HR",
            empSalary: 30000
        }

        const employeeTwo: employeeInfo = {
            empId: 1002,
            empName: "Automation",
            empDept: "IT",
            empSalary: 60000
        }

        console.log(employeeOne)

        console.log(employeeOne["empId"])
        console.log(employeeOne.empId)

        interface employeeInfo {
            location?: string
        }

        const employeeThree: employeeInfo = {
            empId: 1002,
            empName: "Automation",
            empDept: "IT",
            empSalary: 60000,
            location: "Hyderbad"
        }

        const employeeFour: employeeInfo = {
            empId: 1002,
            empName: "Automation",
            empDept: "IT",
            empSalary: 60000
        }

        type emplyeeIdCard = Pick<employeeInfo, "empId" | "empName">
        
        const employeeOneIDCard: emplyeeIdCard ={
            empId: 1001,
            empName: "Playwright"
        }

        type employeeDetails = Omit<employeeInfo, "empName" | "empDept">

        const employeeOneDetails: employeeDetails = {
            empId: 1001,
            empSalary: 30000
        }
    }

    public mappingObjects(){
        interface employeeInfo{
            empId: number,
            empName: string,
            empLocation: string
        }

        const employeeOne = {
            empId: 1001,
            empName: "Playwright",
            empLocation: "Hyderabad"
        }

        type getEmployeeMappingInfo = {
            [P in keyof employeeInfo as `get${Capitalize<string & P>}`]: () => employeeInfo[P]
        }

        const getEmployeeMappingInfoOne = {
            getEmpId: () => 1234,
            getEmpName: () => "Playwright",
            getEmpLocation: () => "Hyderabad"
        }

        console.log(getEmployeeMappingInfoOne)
    }

    public mappedPromise(){
        interface employeeInfo {
            empId: number,
            empName: string,
            empLocation: string
        }

        const employeeOne = {
            empId: 1001,
            empName: "Playwright",
            empLocation: "Hyderabad"
        }

        type mappedPromise = {
            [P in keyof employeeInfo]: Promise<employeeInfo[P]>
        }

        const mappedPromiseOne = {
            empId: Promise.resolve(1234),
            empName: Promise.resolve("Typescript"),
            empLocation: Promise.resolve("Hyderabad")
        }
    }

    public tupleDemo(){
        type tupleVal = [number, string, boolean]
        type arrVal = (number | string | boolean)[]

        const t1: tupleVal = [1234, "Playwright", true]
        const t2: tupleVal = [1235, "Typescript", false]

        console.log(t1)

        console.log(typeof(t1.concat(t2)))

        console.log(typeof(t1.push(20)))

        console.log(t1)

        console.log(`This is a tuple ${t1}`)

        console.log(t1.findIndex((item) => {
            return typeof item === 'boolean' && item === true
        }))


        console.group(t1.find((item) => {
            return typeof item === 'boolean' && item === true
        }))


        const val1 = t1.findIndex((item) => 
            typeof item === 'boolean' && item === true
        )

        console.log(val1)


        const val2 = t1.find((item) => 
            typeof item === 'boolean' && item === true
        )
        console.log(val2)

        console.log(t1.length)

        console.log(t1.pop())
    }

 //   [1, 2, 3, 1, 2, 4]

 //  [1, 2, 3, 4]

    public setDemo(){
        const set1 = new Set()
        
        set1.add(1234)
        set1.add("Typescript")
        set1.add(10.30)
        set1.add(true)
        set1.add("Typescript")
        set1.add(10.30)
        set1.add(true)

        const set2 = ([1235, "Playwright", 20.49, false])

        console.log(set1)

        console.log(set1.delete(10.3))
        console.log(set1)
        console.log(set1.delete(10.3))

        console.log(set1.forEach((value)=>console.log(value)))

        console.log(set1.has("Typescript"))

    }

    public mapsDemo(){
        const map1 = new Map()

        interface employeeInfo{
            idOfEmp: number,
            NameOfEmp: string,
            LocationOfEmp: string
        }

        const emp1 = {
            idOfEmp: 2345,
            NameOfEmp: "String1",
            LocationOfEmp: "Hyderabad"
        }


        const map2 = {
            empId: 1234,
            empName: "Typescript"
        }

        map1.set("empId", 1235)
        map1.set("empName", "Playwright")
        map1.set("empId", 1236)
        map1.set(emp1, "Playwright")

        console.log(map1)

        console.log(map1.delete(emp1))
        console.log(map1)

        map1.forEach((value)=>console.log(value))

        console.log(map1.get("empId"))

        console.log(map1.keys())

        console.log(map1.values())

        console.log(map1.size)

        //console.log(map1.)
    }


    public m1(value: number): void{
        console.log("Value is "+value.toFixed(2))
    }


}

class ClassTwo{
    public F1(){
        console.log(gVar)
    }
}


const obj = new TypescriptSessions()
obj.M1()
const obj2 = new ClassTwo()
obj.M2()
obj2.F1()
console.log(obj.iVar)
obj.M3()
console.log(TypescriptSessions.sVar)
console.log("=======Conditional statements===============")
obj.conditional_statements()
console.log("=========Loops=============")
console.log("=========For Loop=============")
obj.loops()
console.log("=========For Loop2=============")
obj.loops1()
console.log("=========While Loop=============")
obj.whileLoop()
console.log("=========Arrays =============")
obj.arraysDemo()
console.log("=========String =============")
obj.stringsDemo()
console.log("=========Object =============")
obj.objectsDemo()
console.log("=========Mapping =============")
obj.mappingObjects()
console.log("=========Tuple =============")
obj.tupleDemo()
console.log("=========Set =============")
obj.setDemo()
console.log("=========Maps =============")
obj.mapsDemo()
console.log("=========Exceptions =============")



const sampleObject: any = {price: 50}
//obj.m1(sampleObject)
try{
    obj.m1(sampleObject)
}catch(e){
    console.log((e as Error).message)
}finally{
    console.log("Done")
}





class A{
    public A1(){
        console.log("In class A and in method A1")
    }
}

class B extends A{
    public B1(){
        console.log("In class B and in method B1")
    }
}

class C extends B{
    public C1(){
        console.log("In class C and in method C1")
    }
}

class D extends B{
    public D1(){
        console.log("In class D and in method D1")

        const obj = new C()
        obj.C1()
    }
}

const obj1 = new B()
obj1.B1()
obj1.A1()

const obj3 = new C()
obj3.A1()
obj3.B1()
obj3.C1()

const obj4 = new D()
obj4.D1()


console.log("=========Polymorphisum - Overriding =============")

/*

    Method over loading
    Method over riding

*/

class OR1Class{
    public print(){
        console.log("This is a print statement $$$$$$$$$$$$$$$$$$$$")
    }
}

class OR2Class extends OR1Class{
    public Display(){
        console.log("This is a print statement ###################")
    }

    public print(){
        console.log("This is a print statement !!!!!!!!!!!!!!!!!!!!")
    }
}

const ORObj = new OR2Class()
ORObj.print()

console.log("=========Polymorphisum - Over loading =============")

class OLClass{
    public displayFunc(value: string | number | boolean): string | number| boolean{
        return value
    }
}

class genericClass{
    public genericFunc<T, U, V>(value1: T, value2: U, value3: V): T{
        return value1
    }
}



const OLObj = new OLClass()
console.log(OLObj.displayFunc("Playwright"))
console.log(OLObj.displayFunc(12234))
console.log(OLObj.displayFunc(false))

const genericObj = new genericClass()
genericObj.genericFunc("Playwright", 3456, false)
genericObj.genericFunc(1234, "dummy", true)
genericObj.genericFunc(true, 49.23, 8765)
genericObj.genericFunc(10.34, "check", true)

console.log("=========Interfaces =============")

interface fbInterface{
    fbLogin(): string
    fbLogout(): string
    fbLike(): string
    fbShare(): string
}

interface iInterface {
    iLogin(): string
    iLogout(): string
    iLike(): string
    iShare(): string
}

interface xInterface extends iInterface, fbInterface{
    xLogin(): string
    xLogout(): string
    xLike(): string
    xShare(): string
}

abstract class xImp implements xInterface{
    public xLogin(): string{
        return "check"
    }

    public xLogout(): string{
        return "check"
    }

    public xLike(): string{
        return "check"
    }

    abstract xShare(): string
    abstract iLogin(): string
    abstract iLogout(): string
    abstract iLike(): string
    abstract iShare(): string
    abstract fbLogin(): string
    abstract fbLogout(): string
    abstract fbLike(): string
    abstract fbShare(): string
}

abstract class xShareImp extends xImp{
    public xShare(): string{
        return "check"
    }
    abstract iLogin(): string
    abstract iLogout(): string
    abstract iLike(): string
    abstract iShare(): string
    abstract fbLogin(): string
    abstract fbLogout(): string
    abstract fbLike(): string
    abstract fbShare(): string
}




/*

class extends class
interface extends interface
class implements interface 
interface class - NA

*/

console.log("=========Encpasulation =============")

/*
    Encpasulation
    Access identifiers
    How to hide the data in typescript

    3 access identifiers
        Public
        Private
        protected

*/

class EncapsClass1{
    private print(){
        console.log("In Print")
    }

    protected display(){
        console.log("In display")
    }

    public  show(){
        console.log("In show")
    }

    public callingFunc(){
        this.print()
        this.display()
        this.show()
    }
}

class EncapsClass2 extends EncapsClass1{
    public callingFunc(){
        this.display()
        this.show()
        this.callingFunc()
    }
}

const EncapsObj = new EncapsClass2()
EncapsObj.callingFunc()





























