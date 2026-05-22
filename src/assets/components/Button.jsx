import styled from "styled-components";

const ClassButton = styled.button`
    width: 92px;
    height: 44px;
    maring : 8px 23px;
    background: white;
    outline: #1A1A1A ;
    justify-content: center;
    align-items: center;
    display: inline-flex;

    color: #1A1A1A;
    font-size: 18px;
    font-family: Pretendard;
    font-weight: 500;
    cursor: pointer;
`;

export default function Button({ children, onClick }) {
    return (
        <ClassButton onClick={onClick}>
            {children}
        </ClassButton>
    );
}
