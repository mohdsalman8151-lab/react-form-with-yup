import React from 'react'
import { useForm } from 'react-hook-form'
import { registerSchema } from "./schema"
import { yupResolver } from "@hookform/resolvers/yup"

function Form() {
    const { register, handleSubmit, formState:{errors}, } = useForm({
        resolver: yupResolver(registerSchema)
    })
    const onSubmit = data => {
        console.log(data)
    }
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" {...register('name')}  placeholder="Name" /><br />
        {errors.name?.message && <p className='errors'>{errors.name?.message}</p>}
        <input type="email" {...register("email")} placeholder="Email" /><br />
        {errors.email?.message && <p className='errors'>{errors.email?.message}</p>}
        <input type="password" {...register("password")} placeholder="Password" /><br />
        {errors.password?.message && <p className='errors'>{errors.password?.message}</p>}
         <input type="password" {...register("confirmPassword")} placeholder="Confirm Password" /><br />
        {errors.confirmPassword?.message && <p className='errors'>{errors.confirmPassword?.message}</p>}
        Skills:<br />
        <input type="checkbox" value="NodeJs" {...register("skills")}  />NodeJs
        <input type="checkbox" value="ReactJs" {...register("skills")}  />ReactJs
        <input type="checkbox" value="MongoDb" {...register("skills")}  />MongoDb
        {errors.skills?.message && <p className='errors'>{errors.skills?.message}</p>}
        <button type="submit">Register</button>
    </form>
  )
}

export default Form