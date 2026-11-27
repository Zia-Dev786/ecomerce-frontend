
import React, { useState, useRef } from 'react'
import { userverify } from '../services/authServices'
import { useNavigate } from 'react-router-dom'

function UserVerify() {

    const [otp, setOtp] = useState(['', '', '', '', '', ''])
    const inputRefs = useRef([])
    let navigate=useNavigate()

    const handleChange = (value, index) => {

        if (!/^[0-9]*$/.test(value)) return

        const newOtp = [...otp]
        newOtp[index] = value.slice(-1)

        setOtp(newOtp)

        // Move to next input
        if (value && index < 5) {
            inputRefs.current[index + 1].focus()
        }
    }

    const handleKeyDown = (e, index) => {

        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus()
        }
    }

    // Handle OTP paste
    const handlePaste = (e) => {
        e.preventDefault()

        const pastedData = e.clipboardData
            .getData('text')
            .replace(/\D/g, '')
            .slice(0, 6)

        const newOtp = [...otp]

        pastedData.split('').forEach((digit, index) => {
            newOtp[index] = digit
        })

        setOtp(newOtp)

        inputRefs.current[Math.min(pastedData.length, 5)]?.focus()
    }

    async function submit(e) {
        e.preventDefault()

        const otpValue = otp.join('')

        if (otpValue.length !== 6) {
            alert('Please enter a valid 6 digit OTP')
            return
        }

        try {
            let response = await userverify(otpValue)

            console.log(response)
            if(response.message=='success'){
                //home
                navigate('/')
            }

        } catch (e) {
            console.log('error:', e)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                <div className="text-center mb-8">

                    <h2 className="text-3xl font-bold text-gray-800">
                        Verify Your Account
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Enter the 6-digit verification code sent to your email.
                    </p>

                </div>

                <form onSubmit={submit}>

                    <div className="flex justify-center gap-2 sm:gap-3 mb-8">

                        {otp.map((digit, index) => (

                            <input
                                key={index}
                                ref={(el) => inputRefs.current[index] = el}
                                type="text"
                                inputMode="numeric"
                                maxLength="1"
                                value={digit}
                                onChange={(e) => handleChange(e.target.value, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                onPaste={handlePaste}
                                className="w-11 h-12 sm:w-14 sm:h-14 text-center text-xl font-bold border-2 border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                            />

                        ))}

                    </div>

                    <button
                        type="submit"
                        disabled={otp.join('').length !== 6}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition duration-300"
                    >
                        Verify OTP
                    </button>

                </form>

                <p className="text-center text-sm text-gray-500 mt-6">
                    Didn't receive the code?
                    <button
                        type="button"
                        className="text-blue-600 font-semibold ml-1 hover:underline"
                    >
                        Resend OTP
                    </button>
                </p>

            </div>

        </div>
    )
}

export default UserVerify
