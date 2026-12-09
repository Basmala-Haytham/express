
//Assignment3


//1. What is the Node.js Event Loop? 
//The Node.js Event Loop is a mechanism that allows Node.js to handle asynchronous operations without blocking the main thread


//2. What is Libuv and What Role Does It Play in Node.js? 
//Libuv is a C library used by Node.js to handle asynchronous operations. It provides the Event Loop, allowing Node.js to perform tasks without blocking the main thread


//3. How Does Node.js Handle Asynchronous Operations Under the Hood? 
//Node.js handles asynchronous operations using Libuv, the Event Loop, and the Thread Pool. 
//When an asynchronous operation is requested, Node.js delegates it to Libuv's Thread Pool meanwhile, the Main Thread continues executing other code. 


//4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
//The Call Stack is responsible for executing JavaScript functions
//The Event Queue stores callbacks that are ready to be executed
//The Event Loop monitors the Call Stack and the Event Queues, and schedules callbacks for execution when the Call Stack is empty


//5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? 
//The Node.js Thread Pool is a group of background threads provided by Libuv to handle certain time consuming operations, such as file system operations
//By default, it contains 4 threads. Its size can be changed using the UV_THREADPOOL_SIZE environment variable.


//6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?
//Blocking operations stop the Main Thread until the operation is completed, preventing other code from executing. Non-blocking operations allow the Main Thread to continue executing other tasks while the operation runs in the background. When the operation completes, its callback is executed through the event Loop




