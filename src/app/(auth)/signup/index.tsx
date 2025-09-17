'use client'
import React, { ChangeEvent, useState } from 'react'
import Input from '@/app/shared/ui/Input';
import { register } from 'module';
import { useMutation } from '@apollo/client';
import { gql } from 'graphql-tag'
import { create } from 'domain';
import { useForm } from 'react-hook-form';
import { UserInput, userSchema } from '@/app/shared/types/schema';
import { zodResolver } from '@hookform/resolvers/zod';

const CREATEUSER = gql`
mutation createUser($username:String!, $email:String!, $password:String!){
  createUser(username:$username, email:$email, password: $password) {
    id,
    username
  }
}
`

const SignUpForm = () => {
    const { formState: { errors }, register, handleSubmit } = useForm<UserInput>({
        resolver: zodResolver(userSchema)
    })


    const [createUser, { loading, data }] = useMutation(CREATEUSER)
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    })
    const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
        console.log(e.target.value, e.target.name);
        const value = e.target.value;
        const name = e.target.name;
        setFormData({ ...formData, [name]: value });
    }
    const Register = async (data: UserInput) => {
        console.log(data);
        try {
            const response = await createUser({ variables: data })
            console.log(response);
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div>
            <main
                className='w-1/2 rounded bg-gray-950 p-6 m-auto'>
                <h1
                    className='text-center font-extrabold text-white text-4xl py-3'
                >
                    Sign Up
                </h1>
                <form
                    onSubmit={handleSubmit(Register)}
                >
                    <input
                        placeholder='Username'
                        className='w-full px-3 py-3 rounded-md border-1 border-gray-400 mt-3'
                        type="text" {...register('username')}
                    />
                    {errors.username && (
                        <div className='text-red-500 mt-1'>{errors?.username.message}</div>
                    )}
                    <input
                        placeholder='Email'
                        className='w-full px-3 py-3 rounded-md border-1 border-gray-400 mt-3'
                        type="text" {...register('email')}
                    />
                    {errors.email && (
                        <div className='text-red-500 mt-1'>{errors?.email.message}</div>
                    )}
                    <input
                        placeholder='Password'
                        className='w-full px-3 py-3 rounded-md border-1 border-gray-400 mt-3'
                        type="text" {...register('password')}
                    />
                    {errors.password && (
                        <div className='text-red-500 mt-1'>{errors?.password.message}</div>
                    )}
                    <button
                        type='submit'
                        className='w-full bg-blue-500 text-white rounded-2xl p-3 mt-4 hover:bg-blue-600'
                    >
                        Sign Up
                    </button>

                </form>
                {/* <label htmlFor="username" className='pt-6 text-white text-bold ms-2'>Username</label>
                <Input onChange={handleInput} type="text" name="username" className='w-full text-gray-400 border-1 p-3' />
                <label htmlFor="email" className='pt-6 text-white text-bold ms-2'>Email</label>
                <Input onChange={handleInput} type="text" name="email" className='w-full text-gray-400 border-1 p-3' />
                <label htmlFor="password" className='pt-6 text-white text-bold ms-2'>Password</label>
                <Input onChange={handleInput} type="password" name="password" className='w-full text-gray-400 border-1 p-3' />
                <label htmlFor="password" className='pt-6 text-white text-bold ms-2'>Confirm Password</label>
                <Input onChange={handleInput} type="password" className='w-full text-gray-400 border-1 p-3' /> */}

            </main>
        </div>
    )
}

export default SignUpForm