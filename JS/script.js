//Պահպանելով OOP 4 հիմնական սկզբունքները։
//Ունենք Դպրոց, Աշակերտ, Դասատու
//Աշակերտին պետք է տեղափոխել հաջորդ կուրս։ Ինչպես նաև եթե նա չի անցել բալերի օրինակ 10 սանդղակը նրան հեռազնել դպրոցից։ Դասավանդողը պետք է ունենա փորձ ամեն տարի նրա փորձը պետք է մեկով ավելաննա եթե նրա փորձը 5 տարուց ավել է ապա աշխատավարձը բարձրացնել ։
//Փորձը և աշխատավարձը անել get set ով

class User {
  constructor(name) {
    this.name = name;
  }
}

class Student extends User {
  constructor(name, grade, score) {
    super(name);
    this.grade = grade;
    this.score = score;
  }

  movenext() {
    if (this.score >= 10) {
      this.grade++;
      console.log(`${this.name} moved to ${this.grade} grade`);
    } else {
      console.log(`${this.name} removed from school (failed score)`);
    }
  }
}

class Teacher extends User {
  #experience;
  #salary;

  constructor(name, experience, salary) {
    super(name);
    this.#experience = experience;
    this.#salary = salary;
  }

  get experience() {
    return this.#experience;
  }

  get salary() {
    return this.#salary;
  }

  set experience(value) {
    if (this.#experience <= 5 && value > 5) {
      this.#salary += 50000;
    }
    this.#experience = value;
  }

  increaseExperienceEveryYear() {
    this.experience = this.#experience + 1;
    console.log(`${this.name} experience is now ${this.#experience}`);
  }
}

class School {
  constructor(name) {
    this.name = name;
    this.students = [];
    this.teachers = [];
  }

  addStudent(student) {
    this.students.push(student);
  }

  addTeacher(teacher) {
    this.teachers.push(teacher);
  }

  removeStudent(studentName) {
    this.students = this.students.filter((s) => s.name !== studentName);
    console.log(`${studentName} removed from school`);
  }

  checkStudents() {
    const remainingStudents = [];
    this.students.forEach((student) => {
      if (student.score >= 10) {
        student.movenext();
        remainingStudents.push(student);
      } else {
        this.removeStudent(student.name);
      }
    });

    this.students = remainingStudents;
  }
}

const school = new School("Nor dproc");
const student1 = new Student("Sofya", 1, 12);
const student2 = new Student("Ani", 2, 8);
const student3 = new Student("Arthur", 3, 15);
const teacher1 = new Teacher("Vardazaryan", 4, 200000);

school.addStudent(student1);
school.addStudent(student2);
school.addStudent(student3);
school.addTeacher(teacher1);
school.checkStudents();
teacher1.increaseExperienceEveryYear();
teacher1.increaseExperienceEveryYear();
console.log("Final salary:", teacher1.salary);
