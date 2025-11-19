const formatValue = (value: string | number | boolean): string | number | boolean => {
    if(typeof value === 'string')
    {
        return value.toUpperCase();
    }
    else if(typeof value === 'number')
    {
        return value*10;
    }
    else
    {
        return !value;
    }
}

const getLength = (value: string | any[]): number => {
    if(typeof value === 'string')
    {
        return value.length;
    }
    else if(Array.isArray(value))
    {
        return value.length;
    }
     return 0;
    
}

class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}

const filterByRating = (array: { title: string, rating: number }[]): { title: string, rating: number }[] => {
    return array.filter(value => value.rating >= 4.0)
}

const filterActiveUsers = (array: { id: number, name: string, email: string, isActive: boolean }[]): { id: number, name: string, email: string, isActive: boolean }[] => {
    return array.filter(value => value.isActive === true)
}

interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}
const printBookDetails = (value: Book): void => {
    console.log(`Title: ${value.title}, Author: ${value.author}, Published: ${value.publishedYear}, Available: ${value.isAvailable ? 'Yes' : 'No'}`);
}

const getUniqueValues = <T extends string | number>(array1: T[], array2: T[]): T[] => {
    const length1: number = array1.length;
    const length2: number = array2.length;
    const result: T[] = [];

    const isExist = (value: T): boolean => {
        for (let i = 0; i < result.length; i++) {
            if (result[i] === value) {
                return true;
            }
        }
        return false;
    };

    for (let i = 0; i < length1; i++) {
        if (!isExist(array1[i])) {
            result.push(array1[i]);
        }
    }

    for (let i = 0; i < length2; i++) {
        if (!isExist(array2[i])) {
            result.push(array2[i]);
        }
    }

    return result;
}

interface Product {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}
const calculateTotalPrice = (products : Product[]): number => {
    const prices: number[] = products.map(product => {
        const total:number = (product.discount)?product.price * product.quantity * (1-product.discount/100): product.price * product.quantity;
        return total;
    })
    const totalPrice: number = prices.reduce((summation, price)=> summation + price, 0);
    return totalPrice;
}
