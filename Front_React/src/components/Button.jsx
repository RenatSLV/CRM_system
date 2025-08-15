function Button({
    width = '100%',
    hight = '10px',
    BgColor = '#f4f4f4',
    TextColor = '#000000',
    text_size = '14px',
    text_bold = '0',
    content = 'default',
    onClick,
    border = '0px',
    border_radius = '0px',
    border_color = '',
    mt = 'none',
    mr = 'none',
    ml = 'none',
    mb = 'none',
    pt = 'none',
    pr = 'none',
    pl = 'none',
    pb = 'none',
    margin = 'none',
    padding = 'none',
    text_alight = 'center',
    type = 'submit',
    disabled = ''
    

}){
    return(
        <>
            <button 
                type={type}
                disabled={disabled}
                style={{
                    width: width,
                    height: hight, 
                    backgroundColor: BgColor, 
                    color: TextColor,
                    fontSize: text_size,
                    fontWeight: text_bold,
                    border: border,
                    borderRadius: border_radius,
                    borderColor: border_color,
                    marginTop: mt,
                    marginRight: mr,
                    marginLeft: ml,
                    marginBottom: mb,
                    paddingTop: pt,
                    paddingLeft: pl,
                    paddingRight: pr,
                    paddingBottom: pb,
                    margin: margin,
                    padding: padding,
                    textAlign: text_alight
                }} 
                onClick={onClick}>
                    {content}
            </button>
        </>
    )
}

export default Button;