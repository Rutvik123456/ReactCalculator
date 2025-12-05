
import styles from "./ButtonCont.module.css"

function ButtonBox() {

    const Buttonlist = ['C','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.']

    return<div className={styles.buttonContainer}>
        {Buttonlist.map(Buttonitem => <button className={styles['button']}>{Buttonitem}</button>)}
      
    </div>
}

export default ButtonBox;