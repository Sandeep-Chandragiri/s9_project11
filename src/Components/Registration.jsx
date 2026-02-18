import React, { useState } from 'react'

const Register = () => {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [status, setStatus] = useState("Not Valid")

    const btnSubmitClick = () => {
        alert("I am submit button")
    }

    const btnResetClick = () => {
        setUsername("")
        setPassword("")
        setConfirmPassword("")
        setStatus("Not Valid")
        alert("Reset button clicked")
    }

    const validateUsername = (value) => {
        if (value.length >= 8) {
            setStatus("Valid")
        } else {
            setStatus("Not Valid")
        }
    }

    const isFormValid =
        status === "Valid" &&
        password !== "" &&
        password === confirmPassword

    return (
        <div>
            <h3>Register</h3>

            <table border="2">
                <tbody>

                    <tr>
                        <td><h5>Registration</h5></td>
                    </tr>

                    <tr>
                        <td>
                            <input
                                type="text"
                                placeholder="Enter the username"
                                value={username}
                                onChange={(e) => {
                                    setUsername(e.target.value)
                                    validateUsername(e.target.value)
                                }}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <input
                                type="password"
                                placeholder="Enter the password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <input
                                type="password"
                                placeholder="Confirm password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <input type="text" placeholder="Enter the email id" />
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <h5>
                                {username} ::: {status}
                                <br />
                                
                            </h5>
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <button
                                disabled={!isFormValid}
                                onClick={btnSubmitClick}
                            >
                                Submit
                            </button>

                            &nbsp;

                            <button onClick={btnResetClick}>
                                Reset
                            </button>
                        </td>
                    </tr>

                </tbody>
            </table>
        </div>
    )
}

export default Register