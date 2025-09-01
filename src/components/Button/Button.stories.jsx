import { Button } from "./Button";

export default {
    title: "Components/Button",
    component: Button
}

export const Primary = () => <Button label={"Click Me"} variant="primary" onClick={() => alert("Hi")}/>
export const Secondary = () => <Button label={"Cancel"} variant="secondary"/>