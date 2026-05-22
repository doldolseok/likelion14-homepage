import styled from "styled-components";
import skon from "../image/SKONImage.png";
import skuaddres from "../image/SKUaddress.png";

const FooterContainer = styled.div`
    width: 100%;
    height: 160px;
    padding: 16px 32px;
    box-sizing: border-box;
    background: #F9F9F9;
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

const SKUaddres = styled.img`
    width: 636px;
    height: 84px;
`;

const SKON = styled.img`
    width: 59px;
    height: 101px;
`;

export default function Footer() {
    return (
        <FooterContainer>
            <SKUaddres src={skuaddres} />
            <SKON src={skon} />
        </FooterContainer>
    );
}