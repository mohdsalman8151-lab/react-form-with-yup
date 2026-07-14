import * as yup from "yup"
export const registerSchema = yup.object({
    name: yup
        .string()
        .required("Name is required")
        .test(
            "no-admin",
            "Admin not allowed",
            value => value !== "admin"

        ),
    email: yup
        .string()
        .when("name",{
            is: name => name.length < 10,
            then: schema => schema.required("Email is required").email("Invalid email"),
            otherwise : schema => schema.notRequired()
        })
        // .required("Email is required")
        // .email("Invalid email")
        // .test(
        //     "check-email",
        //     "Email already exist",
        //     async value => {
        //         const response = await fetch(`https://jsonplaceholder.typicode.com/users?email=${value}`)
        //         const data = await response.json()
        //         return data.length === 0
        //     }
        // )
        ,
    password: yup
        .string()
        .required("Password is required")
        .min(6, "min six digit required"),
    confirmPassword: yup
        .string()
        .required("Confirm password is required")
        .oneOf([yup.ref("password")], "Confirm not match"),
    skills: yup
        .array()
        .of(yup.string())
        .min(2, "Select at least two skills")


})