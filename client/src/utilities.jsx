import axios, { create } from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import { useOutletContext } from 'react-router';

const {create, setCreate} = useOutletContext();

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
        setCreate(true)
        let {email, token} = response.data;
        localStorage.setItem("token", token);
        api.defaults.headers.common["Authorization"] = `Token ${token}`;
        return email
    }
    toast("You're username or password was invalid!")
    return null;
}
<ToastContainer />