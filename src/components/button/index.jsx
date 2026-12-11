function Button(props) {
 const {onclick, buttonName,color,padright,padleft,padup,paddown,rounded,textcolor,textfont,buttonwidth} = props;
    return (
    <button 
    onClick={onclick}
    style={{
      backgroundColor : color || "orange",
      color : textcolor || "Black",
      borderRadius : rounded || "25px",
      paddingTop : padup || "10px",
      paddingBottom : paddown || "10px",
      paddingRight : padright || "30px",
      paddingLeft : padleft || "30px",
      fontWeight : textfont || "600",
      width : buttonwidth || "full",
    }}
    >{buttonName}</button>
  )
}

export default Button