import { Text } from "react-native";

type TitleProps = {
    
    text: string,
    color?: string,
    size?: number

};

function Title(props: TitleProps) {
    return (

        <Text
          style={{
            color: props.color || '#ffffffff',
            fontSize: props.size || 70,
            fontWeight: 'light',
            fontFamily: 'Pixel', // Aquí usamos la fuente que cargamos
          }}
        >
          {props.text}
        </Text>
    );
}

export default Title;