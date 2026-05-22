import styled from "styled-components";
import smile from "../image/SmileImage.png";

const MemberCard = styled.div`
    width: 236px;
    border: 1px solid #1A1A1A;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
`;

const MemberPhoto = styled.div`
    width: 100%;
    height: 216px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ffffff;
`;

const InfoBoxIntro = styled.div`
    flex: 1;
    width: 100%;
    display: flex; 
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 9px;
    padding: 18px 24px;
    box-sizing: border-box;
    background: #F8FBE7;
`;

const SmileImage = styled.img`
    width: 180px;
    height: 150px;
`;

const MemberName = styled.p`
    margin: 0;
    color: #1A1A1A;
    font-size: 22px;
    font-family: Pretendard;
    font-weight: 700;
    text-align: left;
    word-wrap: break-word;
`;

const MemberDept = styled.p`
    margin: 0;
    color: #1A1A1A;
    font-size: 16px;
    font-family: Pretendard;
    font-weight: 500;
    text-align: left;
    word-wrap: break-word;
    white-space: pre-line;
    
`;

export default function InfoBox({ name, department, photo }) {
    return (
        <MemberCard>
            <MemberPhoto>
                <SmileImage src={photo ?? smile} alt={name} />
            </MemberPhoto>
            <InfoBoxIntro>
                <MemberName>{name}</MemberName>
                <MemberDept>{department}</MemberDept>
            </InfoBoxIntro>
        </MemberCard>
    );
}