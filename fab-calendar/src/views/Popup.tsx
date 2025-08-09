// import React from "react";
import styled from "styled-components";

interface Props {
    className?: string;
}

const Popup = (props: Props) => {

    return (
        <div className={props.className}>
            Hello, new Chrome Extension here.
        </div>
    );
};

export default styled(Popup)`
    background-color: red;
`;
