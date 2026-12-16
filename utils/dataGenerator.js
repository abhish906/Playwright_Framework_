const { faker } = require('@faker-js/faker');

class RandomDataUtil {
  // ---------- Person ----------
  static getFirstName() {
    return faker.person.firstName();
  }

  static getLastName() {
    return faker.person.lastName();
  }

  static getFullName() {
    return faker.person.fullName();
  }

  static getEmail() {
    return faker.internet.email();
  }

  static getPhoneNumber() {
    return faker.phone.number();
  }

  static getUsername() {
    return faker.internet.username();
  }

  static getPassword(length = 10) {
    return faker.internet.password({ length });
  }

  static getCountry() {
    return faker.location.country();
  }

  static getState() {
    return faker.location.state();
  }

  static getCity() {
    return faker.location.city();
  }

  static getStreet() {
    return faker.location.street();
  }

  static getStreetAddress() {
    return faker.location.streetAddress();
  }

  static getZipCode() {
    return faker.location.zipCode();
  }

  static getLatitude() {
    return faker.location.latitude().toString();
  }

  static getLongitude() {
    return faker.location.longitude().toString();
  }

  // ---------- Date & Time ----------
  static getCurrentDate() {
    return new Date().toISOString().split('T')[0];
  }

  static getRecentDate(days = 10) {
    return faker.date.recent({ days }).toISOString().split('T')[0];
  }

  static getFutureDate(years = 1) {
    return faker.date.future({ years }).toISOString().split('T')[0];
  }

  static getPastDate(years = 1) {
    return faker.date.past({ years }).toISOString().split('T')[0];
  }

  // ---------- Commerce ----------
  static getProductName() {
    return faker.commerce.productName();
  }

  static getProductDescription() {
    return faker.commerce.productDescription();
  }

  static getProductPrice() {
    return faker.commerce.price({ min: 1, max: 500, dec: 2 });
  }

  static getDepartment() {
    return faker.commerce.department();
  }

  static getImageUrl() {
    return faker.image.url();
  }

  static getNumber() {
    return faker.number.int({ min: 1, max: 999 });
  }

  // ---------- API Payload Generators ----------
  static generateInvalidLoginPayload() {
    return {
      username: RandomDataUtil.getUsername(),
      password: RandomDataUtil.getPassword(),
    };
  }

  static generateProductPayload() {
    return {
      title: RandomDataUtil.getProductName(),
      price: Number(RandomDataUtil.getProductPrice()),
      description: RandomDataUtil.getProductDescription(),
      image: RandomDataUtil.getImageUrl(),
      category: RandomDataUtil.getDepartment().toLowerCase(),
    };
  }

  static generateUpdatedProductPayload() {
    const product = RandomDataUtil.generateProductPayload();
    return {
      ...product,
      title: 'Updated ' + product.title,
    };
  }

  static generateUserPayload() {
    return {
      email: RandomDataUtil.getEmail(),
      username: RandomDataUtil.getUsername(),
      password: RandomDataUtil.getPassword(),
      name: {
        firstname: RandomDataUtil.getFirstName(),
        lastname: RandomDataUtil.getLastName(),
      },
      address: {
        city: RandomDataUtil.getCity(),
        street: RandomDataUtil.getStreet(),
        number: RandomDataUtil.getNumber(),
        zipcode: RandomDataUtil.getZipCode(),
        geolocation: {
          lat: RandomDataUtil.getLatitude(),
          long: RandomDataUtil.getLongitude(),
        },
      },
      phone: RandomDataUtil.getPhoneNumber(),
    };
  }

  static generateUserUpdatePayload() {
    const user = RandomDataUtil.generateUserPayload();
    return {
      ...user,
      username: 'updated-' + user.username,
    };
  }

  static generateCartPayload(userId) {
    return {
      userId: userId,
      date: RandomDataUtil.getCurrentDate(),
      products: [
        {
          productId: RandomDataUtil.getNumber(),
          quantity: RandomDataUtil.getNumber(),
        },
      ],
    };
  }

  static generateUpdatedCartPayload(userId) {
    return {
      userId: userId,
      date: RandomDataUtil.getCurrentDate(),
      products: [
        {
          productId: RandomDataUtil.getNumber(),
          quantity: RandomDataUtil.getNumber(),
        },
      ],
    };
  }
}

module.exports = { RandomDataUtil };
