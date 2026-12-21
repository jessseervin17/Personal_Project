import axios, { create } from 'axios';
import { toast } from 'react-toastify';
import Spinner from 'react-bootstrap/Spinner';
// import { useNavigate } from 'react-router';
// import { useNavigate } from './App.jsx';

// const navigate = useNavigate()

// const {verified, setVerified} = useOutletContext();

export const api = axios.create({
    baseURL: "/api/v1/",

    //asking axios if status ok for all respones
    //only 200 ok by default
    //= true, takes away error calling
    validateStatus: () => true,
});

/*
Idea:
Function used by both register and login pages
Url passed in from register and login
Is either register or login endpoint, depending on which page passes in
*/
export const userAuth = async(email, password, url) => {
    let response = await api.post(url, {
        email: email,
        password: password
    });
    if (response.status === 201 || response.status === 200){
        // setVerified(true)
        let {email, token} = response.data;
        localStorage.setItem("token", token);
        api.defaults.headers.common["Authorization"] = `Token ${token}`;
        return email;
    }
    toast("No account with these credentials, try registering!");
    return null;
}

export const userConfirmation = async() => {
    let token = localStorage.getItem("token");
    if (token){
        api.defaults.headers.common["Authorization"] = `Token ${token}`;
        let response = await api.get("auth/me/");
        if (response.status===200){
            return response.data.email;
        }
        return null;
    }
    return null;
};

export const userLogOut = async () => {
    let response = await api.post("auth/logout/");
    if (response.status===204){
        localStorage.removeItem("token");
        delete api.defaults.headers.common["Authorization"];
        return null;
    }
    toast("Something went wrong, logout failed!");
    return null;
}

// export const updateWholeUser = async (userObj) => {
//     let response = await api.put("auth/me/", userObj);
//     if (response.status===200){
//         console.log("SUCCESS", response)
//         return response.data;
//     }
//     console.log("FAILURE", response)
//     return null;
// }

export const updatePartialUser = async (userObj) => {
    let response = await api.patch("auth/me/", userObj);
    console.log("PARTIAL USER RETURN", response)
    if (response.status===200){
        return response.data;
    }
    return null;
}

export const getUserInfo = async () => {
    let response = await api.get("auth/me/");
    if (response.status===200){
        return response.data;
    }
    return null;
}

export const getTrips = async() => {
    let response = await api.get("trips/")
    if (response.status===200){
        let trips = response.data;
        return trips;
    }
    return [];
}

export const aTrip = async({ params }) => {
    console.log(params.tripId, typeof(params.tripId))
    let response = await api.get(`trips/${Number(params.tripId)}/`);
    if (response.status===200){
        console.log("SUCCESS", response)
        return response.data;
    }
    else{
        console.log("FAIL", response)
        return null;
    }
}

export const createTrip = async (tripObj) => {
    let response = await api.post("trips/", tripObj);
    if (response.status === 201){
        return response.data;
    }
    return null
}

export const updateTrip = async (tripObj) => {
    let response = await api.put(`trips/${tripObj.id}/`, tripObj);
    if (response.status === 200){
        return response.data
    }
    return null
}

export const removeATrip = async(id) => {
    let response = await api.delete(`trips/${id}/`);
    if (response.status===204){
        return "SUCCESS";
    }
    return null
}

export const theLoader = async () => {
    let loaderObj = {userState: await userConfirmation(), tripState: await getTrips()};
    // console.log("FROM LOADER", loaderObj)
    return loaderObj;
}

export const searchPlaces = async(placeDesc) => {
    let response = await api.post("search/places/");
    if (response.status===201){
        return response.data
    }
    return null
}

export const searchWeather = async(zipcode) => {
    let response = await api.get("search/weather");
    if (response.status===200){
        return response.data
    }
    return null
}

export const hydrater = () => {
    return (
        <Spinner animation="border" />
    )
}