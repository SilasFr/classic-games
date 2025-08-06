import React from "react";
import styled from "styled-components";

export default function Container({children}){
    return (
        <CentralizedContainer className="">
            {children}
        </CentralizedContainer>
    )
}

const CentralizedContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin: auto;
`