import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface TypographyProps {
    data: string;
    image?: any;
}
export const Typographyh1: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="h1" component="div" gutterBottom>
            {data}
        </Typography>
    );
}
export const Typographyh2: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="h2" component="div" gutterBottom>
            {data}
        </Typography>
    );
}
export const Typographyh3: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="h3" component="div" gutterBottom >
            {data}
        </Typography>
    );
}
export const Typographyh4: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="h4" component="div" gutterBottom>
            {data}
        </Typography>
    );
}
export const Typographyh5: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="h5" component="div" gutterBottom >
            {data}
        </Typography>
    );
}

export const Typographyhslide: React.FC<TypographyProps> = ({ data }) => {
    return (
        <div style={{
            whiteSpace: 'normal',
            overflowWrap: 'break-word',
            fontSize: '10px',
            textAlign: 'justify',
            color: 'white'
        }}>
            <Typography component="div" gutterBottom >
                {data}
            </Typography></div>
    );
}

export const Typographyhside: React.FC<TypographyProps> = ({ data }) => {
    return (
        <div style={{
            whiteSpace: 'normal',
            overflowWrap: 'break-word',
            fontSize: '10px',
            textAlign: 'justify',
            color: 'black'
        }}>
            <Typography component="div" gutterBottom >
                {data}
            </Typography></div>
    );
}
export const Typographyh6: React.FC<TypographyProps> = ({ data, image }) => {
    // Define the image style
    const imageStyle = {
        width: '70px', // Adjust the image size as needed
        height: '50px',
        marginLeft: '10px', // Space between the text and the image
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="h6" gutterBottom component="div">
                {data}
            </Typography>
            {image && <img src={image} alt={data} style={imageStyle} />}
        </div>
    );
}
export const Typographysubetitle1: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="subtitle1" gutterBottom component="div">
            {data}
        </Typography>
    );
}
export const Typographysubetitle2: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="subtitle2" gutterBottom component="div">
            {data}
        </Typography>
    );
}
export const Typographybody1: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="body1" gutterBottom>
            {data}
        </Typography>
    );
}
export const Typographybody2: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="body2" gutterBottom>
            {data}
        </Typography>
    );
}
export const Typographybuttontext: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="button" display="block" gutterBottom>
            {data}
        </Typography>
    );
}
export const Typographycaption: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="caption" display="block" gutterBottom>
            {data}
        </Typography>
    );
}
export const Typographyoverline: React.FC<TypographyProps> = ({ data }) => {
    return (
        <Typography variant="overline" display="block" gutterBottom>
            {data}
        </Typography>
    );
}