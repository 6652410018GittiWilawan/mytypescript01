//class Instance(Obj)
class Student{
    //data - ตัวแปร
    fname: string =''
    age:number = 0
    //method - ฟังก์ชั่น
    showInfo(){
        console.log(`Hi ${this.fname}`)
        console.log(`Your age ${this.age}`)
    }
}

let ob1 = new Student()
let ob2 = new Student()

ob1.fname = 'lily'
ob1.age = 19