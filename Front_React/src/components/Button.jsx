function Button({
    width = '100%',
    hight = '10px',
    BgColor = '#f4f4f4',
    TextColor = '#000000',
    content = 'default',
    onClick
}){
    return(
        <>
        <button style={{width: width, high: hight, BgColor:BgColor, TextColor: TextColor}} onClick={onClick}>{content}</button>
        </>
    )
}

export default Button;