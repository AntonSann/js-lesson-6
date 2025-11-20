// створити початковий клас Abonent, де зберігатимуться ім`я і номер
// створити set який прийматиме телефон і номер
// створити get який виводитиме данні про абонента
// створити три різних користувача
// вивести данні
// Створити телефонну книгу

class Abonent {
  _name = "";
  _phoneNumber = "";

  set name(value) {
    if (typeof value === "string" && value.length > 2 && value.length < 20) {
      this._name = value;
    }
    this._name = value;
  }

  get name() {
    return this._name;
  }

  set phoneNumber(phoneNumber) {
    if (this.isValidPhone(phoneNumber)) {
      return (this._phoneNumber = phoneNumber);
    }
  }
  get phoneNumber() {
    return this._phoneNumber;
  }
  isValidPhone(phone) {
    return /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(phone);
  }
}

let contact = new Abonent();
contact.name = "Ivan";
contact.phoneNumber = "+380993455487";
console.log(contact.phoneNumber);
