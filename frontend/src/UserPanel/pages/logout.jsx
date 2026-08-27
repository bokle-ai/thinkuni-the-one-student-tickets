import { useEffect } from 'react';
const Logout = () => {

    useEffect(() => {
        localStorage.clear();
        window.location.href = "/sign-in";
    }, []);

    return null;

}
export default Logout;
                