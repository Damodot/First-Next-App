"use client";
import { useState, type ChangeEvent } from "react";
import Input from "@/app/shared/ui/Input";
import { useMutation } from "@apollo/client";
import { gql } from "graphql-tag";
import { useRouter } from "next/navigation";


const CREATE_USER = gql`
 mutation loginuser($email: String!, $password: String!) {
  loginUser(email: $email, password: $password) {
    user {
      id
      username
    }
    token
  }
}

`;

const LoginForm = () => {
    const [createuser, { loading, data }] = useMutation(CREATE_USER);
    const [formdata, setFormdata] = useState({
        email: "",
        password: "",
    });

    const handleinputchange = (e: ChangeEvent<HTMLInputElement>) => {
        const name = e.target.name;
        const value = e.target.value;
        setFormdata({ ...formdata, [name]: value });
    };
    const router = useRouter();

    const Handlelogin = async () => {
        console.log(formdata);
        try {
            const { data } = await createuser({ variables: formdata });
            console.log(data);

            const response = await fetch('http://localhost:3000/api/setcookies', {
                method: 'POST',
                body: JSON.stringify({ token: data.loginUser.token })
            })
            console.log(response);

            if (response.status === 200) {
                router.push("/dashboard");
            }
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <div className="w-[500px] py-4 px-6 mx-auto shadow-md">
            <h1 className="text-center text-black text-2xl font-bold">Login</h1>
            <div>
                <Input
                    className="w-full px-3 py-2 rounded-md  border-1  mt-3 border-gray-400"
                    name="email"
                    placeholder="Email"
                    type="text"
                    onChange={handleinputchange}
                />
                <Input
                    className="w-full px-3 py-2 border-1 border-gray-400 mt-3 rounded-md "
                    name="password"
                    placeholder="Password"
                    type="password"
                    onChange={handleinputchange}
                />
                <button
                    onClick={Handlelogin}
                    disabled={loading}
                    className="bg-black rounded-md px-3 py-2 text-white mt-3 block"
                >
                    {loading ? "Loading..." : "Login"}
                </button>
            </div>
        </div>
    );
};

export default LoginForm;