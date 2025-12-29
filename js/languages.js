/* Global Data */
const languages = [
    {
        id: 'javascript',
        name: 'JavaScript',
        year: 1995,
        creator: 'Brendan Eich',
        extension: '.js',
        description: 'The language of the web. Originally created to make web pages alive, it has evolved into a powerhouse for both frontend and backend development.',
        features: ['Dynamic typing', 'Prototype-based object-orientation', 'First-class functions', 'Event-driven'],
        color: '#f7df1e',
        helloWorld: `console.log("Hello, World!");`
    },
    {
        id: 'python',
        name: 'Python',
        year: 1991,
        creator: 'Guido van Rossum',
        extension: '.py',
        description: 'A language that emphasizes readability and simplicity. Favored by data scientists, AI researchers, and beginners alike.',
        features: ['Easy readability', 'Huge standard library', 'Dynamic typing', 'Interpreted'],
        color: '#306998',
        helloWorld: `print("Hello, World!")`
    },
    {
        id: 'rust',
        name: 'Rust',
        year: 2010,
        creator: 'Graydon Hoare (Mozilla)',
        extension: '.rs',
        description: 'A language empowering everyone to build reliable and efficient software. Known for memory safety without garbage collection.',
        features: ['Memory safety', 'Zero-cost abstractions', 'Concurrency without data races', 'Pattern matching'],
        color: '#dea584',
        helloWorld: `fn main() {
    println!("Hello, World!");
}`
    },
    {
        id: 'go',
        name: 'Go',
        year: 2009,
        creator: 'Robert Griesemer, Rob Pike, Ken Thompson',
        extension: '.go',
        description: 'Statically typed, compiled language designed at Google. Features built-in concurrency and a simple syntax for scalable systems.',
        features: ['Goroutines', 'Garbage collection', 'Structural typing', 'Fast compilation'],
        color: '#00add8',
        helloWorld: `package main
import "fmt"

func main() {
    fmt.Println("Hello, World!")
}`
    },
    {
        id: 'cpp',
        name: 'C++',
        year: 1985,
        creator: 'Bjarne Stroustrup',
        extension: '.cpp',
        description: 'An extension of the C programming language. It is a high-performance language used in game development, systems programming, and more.',
        features: ['Object-oriented', 'Low-level memory manipulation', 'Templates', 'High performance'],
        color: '#00599c',
        helloWorld: `#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}`
    },
    {
        id: 'typescript',
        name: 'TypeScript',
        year: 2012,
        creator: 'Microsoft',
        extension: '.ts',
        description: 'JavaScript with syntax for types. It adds optional static typing to the language, making it easier to manage large codebases.',
        features: ['Static typing', 'Interfaces', 'Generics', 'ES6+ support'],
        color: '#3178c6',
        helloWorld: `const greeting: string = "Hello, World!";
console.log(greeting);`
    }
];
