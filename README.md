Blog:

1. What are some differences between interfaces and types in TypeScript?
   
  answer: টাইপস্ক্রিপ্টে type এবং interface ব্যবহার করা হয় অবজেক্ট এর স্ট্রাকচার এবং shape ডিফাইন করার জন্য। 
    .syntax:  type ডিফাইন করা হয় type keyword ব্যবহার করে, যেখানে interface ডিফাইন করা হয় interface keyword ব্যবহার করে।
    
      Example:
        type Product = {
          title: string;
          price: number;
        }
        interface Product{
          title: string;
          price: number;
        }

    . ডিক্লারেশন মার্জিং: একই নামে একাধিক interface ডিক্লার করা যায় এবং টাইপস্ক্রিপ্ট নিজে থেকে সেগুলোকে এক করে একটি বড় interface তৈরি করে ফেলে। অন্যদিকে type alias একবার ডিক্লেয়ার করলে সেই একই নামে দ্বিতীয়বার ডিক্লেয়ার করা যায় না।

    interface Example:
        interface Product {
          title: string;
          price: number;
        }
        interface Product{
          stock: number;
          discount: number;
        }

        const product: Product{
          title: 'Canvas shoe', 
          price: 500, 
          stock: 5, 
          discount: 50
        }

    type Example:
        type Product = {
          title: string;
          price: number;
        }
        type Product = { //// আপনি এটা করতে পারবেন না। মানে দুইবার ডিক্লেয়ার করা যায় না।
          stock: number;
          discount: number; 
        }

    . তবে Interface ভালো যখন আপনি object-এর structure define করবেন এবং পরে extend করার দরকার হতে পারে।
    . Type বেশি flexible - union, intersection, primitives সব কিছুতে কাজ করে।

2. What is the use of the keyof keyword in TypeScript? Provide an example.

  answer: keyof keyword হলো একটি TypeScript operator যা একটি object type  এর সব key গুলোকে union type হিসেবে বের করে আনে। keyof keyword ব্যবহার করলে আপনাকে manually union লিখতে হয় না, এবং interface পরিবর্তন করলে automatically update হয়ে যায়!

  example:
        interface Product {
          title: string;
          price: number;
          stock: number;
        }

        type ProductKeys = keyof Product;

        const product: Product = {
          title: 'Canvas shoe',
          price: 500,
          stock: 5,
        }

        type ProductKeys = 'title' | 'price' | 'stock';





