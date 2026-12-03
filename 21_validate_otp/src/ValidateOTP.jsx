import { useRef, useState, useEffect } from "react";

const OTP_DIGITS_COUNT = 5;

const ValidateOTP = () => {

    const [inputArr, setInputArr] = useState(
        new Array(OTP_DIGITS_COUNT).fill("")
    )

    const refArr = useRef([]);

    useEffect(() => {
        refArr.current[0]?.focus();
    }, [])

    const handleOnChange = (value, index) => {

        if (isNaN(value)) return
        console.log(value);
        const newValue = value.trim();
        const newArr = [...inputArr]
        newArr[index] = newValue.slice(-1);
        setInputArr(newArr);
        newValue && refArr.current[index + 1]?.focus();
    }

    const handleOnKeyDown = (e, index) => {
        console.log(e);

        if (!e.target.value && e.key === "Backspace") {
            refArr.current[index - 1]?.focus();
        }
    }

    return (
        <div className="container">
            <h1>Validate OTP</h1>

            {inputArr.map((input, index) => {
                return (
                    <input type="text"
                        key={index}
                        className="otp-input"
                        value={inputArr[index]}
                        onChange={(e) => handleOnChange(e.target.value, index)}
                        ref={(input) => (refArr.current[index] = input)}
                        onKeyDown={(e) => handleOnKeyDown(e, index)}
                    />
                )
            })}
        </div>
    )
}

export default ValidateOTP
