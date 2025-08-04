const API_DOMAIN= "http://localhost:3000/";

export const get = async (url)=> {
    const response= await fetch(API_DOMAIN+url);
    const result = await response.json();
    return result;
}

export const post = async(path , options)=> {
    const response = await fetch(API_DOMAIN+path, {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-type": "application/json"
        },
        body: JSON.stringify(options),
    });
    const result= await response.json();
    return result;
}
// export const get = async (url) => {
//     try {
//         console.log('GET request to:', API_DOMAIN + url);
//         const response = await fetch(API_DOMAIN + url);
        
//         // Kiểm tra response có thành công không
//         if (!response.ok) {
//             console.error('GET failed:', response.status, response.statusText);
//             throw new Error(`HTTP error! status: ${response.status}`);
//         }
        
//         const result = await response.json();
//         console.log('GET result:', result);
//         return result;
        
//     } catch (error) {
//         console.error('Error in GET request:', error);
//         // Trả về array rỗng cho checkExits
//         return [];
//     }
// }

// export const post = async (path, options) => {
//     try {
//         console.log('POST request to:', API_DOMAIN + path);
//         console.log('POST data:', options);
        
//         const response = await fetch(API_DOMAIN + path, {
//             method: "POST",
//             headers: {
//                 Accept: "application/json",
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(options),
//         });
        
//         // Kiểm tra response có thành công không
//         if (!response.ok) {
//             console.error('POST failed:', response.status, response.statusText);
//             throw new Error(`HTTP error! status: ${response.status}`);
//         }
        
//         const result = await response.json();
//         console.log('POST result:', result);
//         return result;
        
//     } catch (error) {
//         console.error('Error in POST request:', error);
//         return null;
//     }
// }

export const del = async(path) => {
    const response =  await fetch(API_DOMAIN+path, {
        method: "DELETE",
    })
    const result= await response.json();
    return result;
}

export const edit =  async(path,options)=> {
    const response= await fetch(API_DOMAIN+path,{
        method: "PATCH",
        headers: {
            Accept: "application/json",
            "Content-type": "application/json",
        },
        body: JSON.stringify(options),
    });
    const result= await response.json();
    return result;
}