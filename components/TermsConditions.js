import React from 'react'
import {View, ScrollView, Text, StyleSheet, Dimensions} from 'react-native'

import Header from './common/Header'
import Config from './common/Config'
import Styles from './common/Styles'

export default class TermsConditions extends React.Component {
  static navigationOptions = {header: null}

  render() {
    Config.log(3, 'Faq: render.')
    // Config.log(5, "Faq: render: this.props:", this.props);
    Config.log(3, 'lang: ' + Config.lang)
    // const thisName = "FAQ";
    const thisName = this.props.navigation.state.params.name
    let List = ''
    const fullWidth = Dimensions.get('window').width //full width
    if (Config.lang === 'ko') {
      List = (
        <Text style={styles.mainText}>
          이용자 이용약관 {'\n'}
          {'\n'}제1장 총칙 {'\n'}
          {'\n'}제1조 (목적) 본 이용약관은 주식회사 DamoGO(이하 “회사”)가 DamoGO
          모바일 어플리케이션에서 그 이용자에게 제공하는 서비스(이하 “본건
          서비스”)와 관련하여, 회사와 이용자 사이의 권리, 의무 및 기타 필요한
          사항을 정하는 것을 목적으로 한다. 본 이용약관은 회사와 이용자 사이의
          PC통신 등을 이용한 전자상거래에 대해서도 그 성질에 반하지 않는 한
          준용된다. {'\n'}
          {'\n'}제2조 (정의) 본 이용약관에서 사용하는 용어의 뜻은 다음과 같다.{' '}
          {'\n'}1. “회사”라 함은 DamoGO 모바일 어플리케이션을 운영하는 회사로서,
          이용자와 본 이용약관에 따라 본건 서비스에 관한 이용계약을 체결한 자를
          말한다. {'\n'}2. “이용자”이라 함은 회사와 본 이용약관에 따라 본건
          서비스에 관한 이용계약을 체결하고 DamoGO 모바일 어플리케이션에서
          상품을 구매하는 회원 및 비회원을 말한다. {'\n'}3. “회원”이라 함은
          회사에 개인정보를 제공하여 DamoGO 모바일 어플리케이션에 회원등록을 한
          자로서, 회사로부터 본건 서비스에 관한 정보를 지속적으로 제공받고 본건
          서비스를 계속적으로 이용할 수 있는 자를 말한다. {'\n'}4. “비회원”이라
          함은 DamoGO 모바일 어플리케이션에 회원등록을 하지 아니하고 본건
          서비스를 이용하는 자를 말한다. {'\n'}5. “사업자”라 함은 DamoGO 사업자
          플랫폼을 통하여 이용자에게 상품을 판매하는 자를 말한다. {'\n'}6.
          “이용계약”이라 함은 회사와 이용자가 본 이용약관 등을 내용으로 체결하는
          이용자의 본건 서비스의 이용에 관한 계약을 말한다. {'\n'}7. “DamoGO
          모바일 어플리케이션”이라 함은 이용자가 사업자로부터 음식 등의 상품을
          사업자가 정한 할인율이 적용된 가격으로 구매하기 위한 모바일
          어플리케이션으로서, 회사가 컴퓨터 등 정보통신설비를 이용하여 위 거래가
          이루어질 수 있도록 설정하고 제공하는 가상의 영업장을 말한다. {'\n'}
          {'\n'}8. “아이디(ID)”라 함은 회사가 회원을 식별하고 회원이 본건
          서비스를 이용하기 위하여, 회원이 설정하고 회사가 승인한 문자 또는
          숫자의 조합을 말한다. {'\n'}9. “비밀번호”라 함은 회사가 해당 회원이
          아이디를 부여 받은 회원임을 확인하고 회원이 본인 정보의 비밀을
          보호하기 위하여, 회원이 설정하고 회사가 승인한 문자 또는 숫자의 조합을
          말한다. 10. “게시물”이라 함은 이용자가 본건 서비스를 이용함에 있어,
          DamoGO 모바일 어플리케이션에 등록한 부호·문자·음성·사진·동영상 및 각종
          파일과 링크 등을 말한다. {'\n'}
          {'\n'}제3조 (약관의 게시와 개정) {'\n'}① 회사는 이용자가 본 이용약관,
          상호 및 대표자 성명, 영업소가 있는 곳의 주소(소비자의 불만을 처리할 수
          있는 곳의 주소를 포함), 전화번호ㆍ전자우편주소, 사업자등록번호,
          통신판매업 신고번호, 호스팅서비스를 제공하는 자의 상호 등을 쉽게 알 수
          있도록 DamoGO 모바일 어플리케이션 초기 화면에 이를 게시한다. 다만, 본
          이용약관의 내용은 이용자가 연결화면을 통하여 볼 수 있도록 할 수 있다.{' '}
          {'\n'}② 회사는 이용자가 약관에 동의하기에 앞서 약관에 정하여져 있는
          내용 중 청약철회·배송책임·환불조건 등과 같은 중요한 내용을 이용자가
          이해할 수 있도록 별도의 연결화면 또는 팝업화면 등을 제공하여 이용자의
          확인을 구한다. {'\n'}③ 회사는 약관의 규제에 관한 법률, 정보통신망
          이용촉진 및 정보보호 등에 관한 법률(이하 “정보통신망법”), 전자문서 및
          전자거래기본법, 전자서명법, 전자상거래 등에서의 이용자 보호에 관한
          법률(이하 “전자상거래법”), 소비자기본법 등 관련 법령을 위배하지 않는
          범위에서 언제든지 본 이용약관을 개정할 수 있다. {'\n'}④ 회사가 약관을
          개정하는 경우, 회사는 그 개정약관의 적용일자 14일 전부터 적용일자
          전일까지 개정약관의 적용일자, 개정사유 및 주요 개정내용을 제1항의
          방법으로 이용자에게 공지한다. 다만, 개정되는 약관의 내용이 회원에게
          불리한 것인 경우, 회사는 위 공지 외에 제13조에서 정한 방법으로
          개정약관의 적용일자, 개정사유 및 주요 개정내용을 각 회원에게 통지한다.{' '}
          {'\n'}⑤ 회사는 전항에 따라 개정약관을 공지 또는 통지함에 있어, 회원이
          14일의 기간 이내에 개정약관에 대하여 명시적인 동의 또는 거부의
          의사표시를 하지 않으면 위 기간이 종료함과 동시에 회원이 개정약관에
          대하여 동의의 의사표시를 표명한 것으로 간주한다는 내용을 위 공지 또는
          통지에 포함시킨다. {'\n'}⑥ 회원이 개정약관을 적용 받음에 동의하지 않는
          경우, 회사는 해당 회원에게 {'\n'}
          {'\n'}개정약관을 적용할 수 없으며 이 경우 해당 회원은 이용계약을
          해지할 수 있다. 다만, 경영상 필요 등 해당 회원에게 개정 전 약관을
          적용할 수 없는 특별한 사정이 있는 경우, 회사는 회원과의 이용계약을
          해지할 수 있다. {'\n'}
          {'\n'}제4조 (이용약관 및 운영정책의 제정과 해석) {'\n'}① 회사는 본
          이용약관 이외에도 회사가 제공하는 다양한 개별 서비스에 대하여 별도의
          서비스 이용약관 또는 운영정책을 제정할 수 있다. {'\n'}② 제1항의 개별
          서비스와 관련하여서는, 이와 관련된 이용약관 또는 운영정책이 본
          이용약관에 우선하여 적용되고 본 이용약관은 이용약관 또는 운영정책의
          규정 및 취지에 반하지 않는 범위 내에서 보충적으로만 적용된다. {'\n'}③
          제1항의 이용약관 및 운영정책과 본 이용약관에서 정하지 아니한 사항이
          있거나 그 해석에 다툼이 있는 경우에는 대한민국의 관련 법령에 따르고
          관련 법령이 존재하지 아니하면 대한민국의 상관례에 따른다. {'\n'}④ 본
          이용약관의 특정 조항 등이 관련 법령에 위반하여 무효로 판단되는 경우,
          우선 회사와 이용자의 합리적인 의사와 해당 조항의 취지를 고려하여
          유효하고 집행이 가능하도록 해당 조항의 의미를 수정 또는 조정한다. 해당
          조항의 수정 또는 조정이 불가능하거나 법원의 판결에 의하여 최종적으로
          해당 조항의 무효 또는 집행불가가 결정된 경우라도, 나머지 조항들은 이와
          관계없이 회사와 이용자의 합리적인 의사를 고려하여 그 효력이 유지될 수
          있는 범위 내에서 여전히 유효하다. {'\n'}
          {'\n'}제2장 이용계약 {'\n'}
          {'\n'}제5조 (이용계약의 체결 및 계약기간) {'\n'}① 이용계약은 이용자가
          되고자 하는 자(이하 “가입신청자”)가 본 이용약관의 내용에 동의를 하고,
          회사가 정한 가입 양식에 따라 이용자 정보를 기입하여 가입 신청을 한 후
          회사가 이에 대하여 승인함으로써 체결된다. 다만, 회사와 가입신청자는
          이용계약을 체결함에 있어 본 이용약관에 더하여 세부 규정을 담고 있는
          특별약관 또는 개별 약정을 이용계약의 내용으로 할 수 있다. {'\n'}②
          회사는 다음 각 호의 사유가 있는 경우 가입신청자의 신청에 대한 승인을
          거절할 수 있다. {'\n'}1. 가입신청자가 본 이용약관에 의하여 이전에
          이용자 자격을 상실한 적이 있는 경우. 다만, 회사가 가입신청자의
          재가입을 승낙한 경우는 예외로 함. {'\n'}
          {'\n'}2. 가입신청자가 청약 시 실명을 사용하지 않거나 타인의 명의를
          사용한 경우. {'\n'}3. 가입신청자가 청약 시 회사에게 허위의 정보를
          제공하거나 회사가 요구하는 정보를 제공하지 않는 경우. {'\n'}4. 이미
          이용계약을 체결한 자의 전자우편주소 또는 휴대폰번호와 가입신청자의
          전자우편주소 또는 휴대폰번호가 동일한 경우. {'\n'}5. 가입신청자가 본
          이용약관의 규정에 반하거나 위법 또는 부당한 방법으로 이용계약의 신청을
          하는 경우. {'\n'}③ 회사는 가입신청자의 신청과 관련하여 가입신청자에게
          전문기관을 통한 실명확인 및 본인인증을 요청할 수 있고 가입신청자는
          이에 응하여야 한다. {'\n'}④ 회사는 본건 서비스와 관련하여 기술상 또는
          업무상 문제로 인해 이용자에게 정상적인 서비스의 제공이 어렵다고
          판단하는 경우 제1항의 승인을 유보할 수 있다. {'\n'}⑤ 회사가 제2항 또는
          제4항에 의하여 가입신청자의 신청에 대한 승인을 거절하거나 승인을
          유보한 경우, 회사는 가입신청자에게 그 사실을 통지하여야 한다. {'\n'}⑥
          이용계약은 회사가 가입신청자의 신청을 승인하여 가입완료를 신청절차상에
          표시하거나 회사의 승인의 의사표시가 제13조의 방식에 따라
          가입신청자에게 도달한 시점에 성립된 것으로 본다. 다만, 별도의 약정에서
          달리 정한 경우에는 그러한 약정에서 정한 일자에 성립된 것으로 본다.{' '}
          {'\n'}⑦ 이용계약의 계약기간은 원칙적으로 회사와 이용자 중 일방이 해당
          이용계약을 해지하기 전까지로 하되, 양 당사자는 별도의 약정을 통해
          계약기간과 조건을 달리 정할 수 있다. {'\n'}⑧ 이용계약이 종료되는 경우,
          회사와 이용자는 본 이용약관 및 이용계약에 따른 권리·의무로부터
          벗어난다. 다만, 이용자가 회사에게 지급하지 않은 구매대금이 있는 등 양
          당사자 사이에 이행되지 아니한 채무가 존재하는 경우에는 그 범위 내에서
          이용계약은 존속하고 양 당사자는 이에 구속된다. {'\n'}
          {'\n'}제6조 (주문 및 결제) {'\n'}① 이용자와 사업자 사이의 상품에 대한
          매매계약은 이용자가 사업자가 제시한 상품의 판매 조건에 응하여 청약의
          의사표시를 하고 이에 대하여 사업자가 승낙의 의사표시를 함으로써
          체결된다. {'\n'}② 회사는 사업자의 성명 또는 상호 및 대표자의 성명,
          주소, 전화번호, 전자우편주소, 통신판매업신고번호와 이를 확인할 수 있는
          사항, 사업자등록번호 등의 사항을 확인하여 이용자의 청약이 이루어지기
          전까지 이용자에게 제공하여야 한다. {'\n'}
          {'\n'}③ 회사는 이용자의 청약에 대하여 다음 각 호에 해당하는 사유가
          있으면 이를 승낙하지 않을 수 있다. 다만, 미성년자와 계약을 체결하는
          경우에는 법정대리인의 동의를 얻지 못하면 미성년자 본인 또는
          법정대리인이 계약을 취소할 수 있다는 내용을 고지하여야 한다. {'\n'}1.
          신청 내용에 허위, 기재누락, 오기가 있는 경우 {'\n'}2. 미성년자가 주류
          등 청소년보호법에서 금지하는 상품을 구매하는 경우 {'\n'}3. 기타
          구매신청에 승낙하는 것이 회사의 기술상 현저히 지장이 있다고 판단 되는
          경우 {'\n'}④ 회사는 이용자로부터 상품의 거래에 관한 청약을 받으면 청약
          의사표시의 수신 확인 및 판매 가능 여부에 관한 정보를 이용자에게
          신속하게 알려야 한다. {'\n'}⑤ 이용자는 다음 또는 이와 유사한 방법으로
          구매한 상품의 대금을 지급할 수 있다. {'\n'}1. 폰뱅킹, 인터넷뱅킹, 메일
          뱅킹 등의 각종 계좌이체. {'\n'}2. 선불카드, 직불카드, 신용카드 등의
          각종 카드 결제. {'\n'}3. 온라인무통장입금. {'\n'}4. 마일리지 등 회사가
          지급한 포인트에 의한 결제. {'\n'}5. 회사와 계약을 맺었거나 회사가
          인정한 상품권에 의한 결제. {'\n'}6. 기타 전자적 지급 방법에 의한
          대금지급 {'\n'}⑥ 회사가 사업자 등 제3자에게 이용자의 개인정보를 제공할
          필요가 있는 경우에는 다음 각 호의 사항을 이용자에게 알리고 동의를
          받는다. {'\n'}1. 개인정보를 제공받는 자. {'\n'}2. 개인정보를 제공받는
          자의 개인정보 이용목적. {'\n'}3. 제공하는 개인정보의 항목. {'\n'}4.
          개인정보를 제공받는 자의 개인정보 보유 및 이용기간. {'\n'}⑦ 회사가
          제3자에게 이용자의 개인정보를 처리할 수 있도록 업무를 위탁하는 경우,
          회사는 다음 각 호의 사항을 이용자에게 알리고 동의를 받아야 한다. 다만,
          회사가 정보통신망법에서 정하고 있는 방법으로 개인정보 처리방침을
          공개하여 알림으로써 본문의 동의절차를 갈음할 수 있다. {'\n'}1.
          개인정보 처리위탁을 받는 자 {'\n'}2. 개인정보 처리위탁을 하는 업무의
          내용 {'\n'}⑧ 회사는 이용자가 본인의 결제내역을 DamoGO 모바일
          어플리케이션 화면을 통하여 확인할 수 있도록 조치하며, 전자상거래법에
          따라 일정기간 동안 결제내역을 보존할 수 있다. {'\n'}
          {'\n'}제7조 (취소 및 환불) {'\n'}① 상품에 대한 취소 및 환불 규정은
          전자상거래법 등 관련 법령을 준수한다. 적합한 환불을 위해 사용자는 회사
          고객 서비스팀에 문의해야 한다. 다만, 다음 각 호의 경우에는 취소 및
          환불이 허용되지 않는다. {'\n'}1. 음식의 조리가 시작된 이후에 이용자가
          단순변심에 의하여 주문을 취소하는 등 이용자의 취소를 인정하면
          사업자에게 회복할 수 없는 손해가 발생하는 경우. 다만, 이용자의 주문 후
          조리가 시작되는 음식의 경우 결제 후 20분이 경과하면 조리를 시작한
          것으로 본다. {'\n'}2. 이용자가 상품 구매 시 고지 받은 수령시간에
          상품을 수령하지 않은 경우. 회원은 사용자에게 아무런 책임도 지지 않아도
          무방하다. 또한, 적합하다고 판단되는 다른 사용자에게 임의로 해당상품을
          판매할 수 있다. {'\n'}② 회사 및 사업자는 별도의 취소 및 환불 관련
          규정을 정할 수 있으며, 이 경우 별도 계약 또는 취소 및 환불 규정이 본
          이용약관에 우선하여 적용된다. {'\n'}③ 회사는 다음 각 호의 경우에 지체
          없이 그 사유를 이용자에게 통지하고, 이용자의 결제내역을 취소하거나
          대금을 지급 받은 경우에는 환급에 필요한 조치를 취한다. {'\n'}1.
          이용자가 본 조에 따라 주문 및 결제한 상품에 대하여 청약철회를 하고
          사업자가 이를 승낙한 경우. {'\n'}2. 이용자가 주문 및 결제한 상품이
          품절 혹은 수량 오기입 등의 사유로 제공될 수 없음을 인지한 경우. {'\n'}
          ④ 본 조의 취소 및 환불은 사업자와 확인 후 처리 하며, 이때 신용카드결제
          및 핸드폰결제의 경우 신용카드사 및 이동통신사의 환불기준에 의거하여
          처리가 완료되는데 시일이 소요될 수 있다. {'\n'}
          {'\n'}제3장 회사의 의무 {'\n'}
          {'\n'}제8조 (서비스에 관한 의무) {'\n'}① 회사는 관련 법령과 본
          이용약관을 위반하지 않으며, 이용자에게 계속적이고 안정적으로 본건
          서비스를 제공하기 위하여 최선을 다하여야 한다. {'\n'}② 회사는 본건
          서비스의 이용과 관련하여 이용자로부터 제기된 의견이 타당하다고 인정될
          경우에는 이를 즉시 처리하여야 하며, 이용자에게 그 처리과정 및 결과를{' '}
          {'\n'}
          {'\n'}전달하여야 한다. {'\n'}③ 회사가 사업자의 DamoGO 모바일
          어플리케이션을 통한 상품 판매에 관하여 이용자로부터 의견을 접수한
          경우, 회사는 즉시 사업자에게 해당 의견을 전달하여야 한다. {'\n'}
          {'\n'}제9조 (개인정보보호 의무) {'\n'}① 회사는 정보통신망법, 개인정보
          보호법, 신용정보의 이용 및 보호에 관한 법률 등 관련 법령이 정하는 바에
          따라 이용자의 개인정보를 보호하여야 한다. {'\n'}② 회사는 이용자가
          안전하게 본건 서비스를 이용할 수 있도록 개인정보(신용정보 포함) 보호를
          위한 보안시스템을 갖추어야 하며, DamoGO 모바일 어플리케이션 초기화면에
          개인정보처리방침을 공시하고 이를 준수한다. 다만, 개인정보처리방침의
          구체적 내용은 연결화면을 통하여 볼 수 있다. {'\n'}③ 개인정보의 보호 및
          사용에 대해서는 제1항의 관련 법령 및 회사의 개인정보처리방침이
          적용된다. 다만, 회사의 개인정보처리방침은 DamoGO 사업자 플랫폼 등
          회사의 공식 사이트 내에서만 적용되며 회사의 공식 사이트에 링크된
          사이트에서는 적용되지 않는다. {'\n'}
          {'\n'}제4장 회원 및 비회원의 의무 {'\n'}
          {'\n'}제10조 (아이디와 비밀번호의 관리에 관한 의무) {'\n'}① 회원의
          아이디와 비밀번호에 관한 관리책임은 회원에게 있으며, 회원은 아이디와
          비밀번호를 제3자가 이용하게 하여서는 아니 된다. {'\n'}② 회원의
          아이디가 공서양속에 어긋나거나 제3자가 회원의 아이디를 회사 및 회사
          운영자의 아이디로 오인할 우려가 있는 경우, 회사는 회원의 해당 아이디
          이용을 제한할 수 있고 회원은 이에 따라야 한다. {'\n'}③ 회원은 아이디
          및 비밀번호가 도용되거나 제3자에 의하여 사용되고 있음을 인지한 경우,
          이를 즉시 회사에 통지하고 회사가 정한 절차에 따라야 한다. {'\n'}④
          제3항의 경우와 관련하여, 해당 회원이 회사에 그 사실을 통지하지
          아니하거나 회사에 통지하였더라도 회사가 정한 절차에 따르지 않음으로
          인하여 회원에게 발생한 손해에 대해서는 회사의 고의 또는 중대한 과실이
          없는 한 회사는 책임을 부담하지 않는다. {'\n'}
          {'\n'}제11조 (이용자의 금지행위 및 시정조치 준수의무) {'\n'}① 이용자는
          다음 행위를 하여서는 아니 된다. {'\n'}1. 제5조 제2항 제2호, 제3호 및
          제5호의 행위. {'\n'}2. 타인의 개인정보 등 정보를 도용하는 행위. {'\n'}
          3. 회사 또는 제3자의 저작권 등 지적재산권을 침해하는 행위. {'\n'}4.
          회사 또는 제3자의 명예를 훼손하거나 모욕하는 행위 {'\n'}5. 회사 또는
          제3자의 업무를 방해하는 행위 {'\n'}6. 외설적이거나 폭력적인
          부호·문자·음성·사진·동영상 기타 공서양속에 반하는 게시물을 DamoGO
          모바일 어플리케이션에 공개 또는 게시하는 행위. {'\n'}7. 고객센터 상담
          내용이 욕설, 폭언, 성희롱 등에 해당하는 행위. {'\n'}8. 제10조 제1항을
          위반하는 행위. {'\n'}9. 제19조 제1항 각 호의 행위 10.
          리버스엔지니어링, 디컴파일, 디스어셈블 및 기타 일체의 가공행위를
          통하여 본건 서비스를 복제, 분해 또 모방 기타 변형하는 행위. 11. 관련
          법령, 본 이용약관, 회사의 이용약관 및 운영정책, 기타 회사와 이용자
          사이에 체결된 별도의 약정을 위반하는 행위. 12. 기타 본건 서비스와
          관련한 위법·부당한 행위. {'\n'}② 이용자는 회사가 본건 서비스의 원활한
          운영을 위하여 이용자에게 특정행위의 시정을 요구하는 경우 이에 따라야
          한다. {'\n'}
          {'\n'}제5장 회원정보의 열람 및 회원에 대한 정보제공 {'\n'}
          {'\n'}제12조 (회원정보의 열람 및 수정) {'\n'}① 회원은 DamoGO 모바일
          어플리케이션의 회원정보 관리 화면을 통하여 언제든지 본인의 회원정보를
          열람하고 수정할 수 있다. 다만, 본건 서비스의 관리를 위하여 필요한
          실명과 아이디 등은 수정할 수 없다. {'\n'}② 회원은 이용계약을 체결할
          당시 기재하였던 회원정보 등이 변경되었을 경우 DamoGO 모바일
          어플리케이션에서 직접 그 내용을 수정하거나 회사의 고객센터 등에 그
          변경사항을 알려야 한다. {'\n'}③ 회원이 회사에게 제2항의 변경사항을
          알리지 않음으로 인하여 본인에게 발생한 손해에 대해서는 회사의 고의
          또는 중대한 과실이 없는 한 회사는 책임을 부담하지 않는다. {'\n'}
          {'\n'}제13조 (이용자에 대한 통지) {'\n'}① 회사의 이용자에 대한 통지는
          본 이용약관 또는 별도의 약정에 달리 정함이 없는 한 이용자가 제공한
          전자우편주소, 전화번호(휴대폰번호 포함), 주소, DamoGO 모바일
          어플리케이션 로그인 시 동의화면 등의 수단으로 할 수 있다. {'\n'}②
          회사는 7일 이상 DamoGO 모바일 어플리케이션 게시판에 통지 내용을
          공지함으로써 전체 이용자에 대한 제1항의 통지를 갈음할 수 있다. 다만,
          이용자 본인의 거래와 관련하여 중대한 영향을 미치는 사항에 대하여는
          개별통지를 한다. {'\n'}③ 이용자는 회사에게 전자우편,
          전화번호(휴대폰번호 포함), 주소 등에 관한 정확한 정보를 제공하여야
          하고 제12조에서 정한 방법에 의하여 해당 정보들의 최신성을 유지하여야
          하며 수시로 회사가 발송한 통지를 확인하여야 한다. {'\n'}
          {'\n'}제14조 (정보의 제공 및 광고의 게재) {'\n'}① 회사는 이용자에게
          필요한 정보를 DamoGO 모바일 어플리케이션 게시판에 공지하거나
          이용자에게 전자우편 등을 발송하는 방법으로 제공할 수 있다. 다만,
          이용자는 거래 관련 정보 및 고객문의 등에 대한 답변 등을 제외하고는
          언제든지 회사가 발송하는 전자우편에 대한 수신을 거절할 수 있다. {'\n'}
          ② 회사가 이용자에게 마케팅 목적의 정보를 전화, 전자우편, 모사전송기기
          등에 의하여 전송하려고 하는 경우, 회사는 이용자의 사전 동의를 받아
          정보통신망법 등 관련 법령을 준수하여야 하고, 이용자는 회사가 정한
          절차에 따라 광고가 게재된 전자우편의 수신을 거절할 수 있다. {'\n'}
          {'\n'}제6장 서비스의 제공과 변경 {'\n'}
          {'\n'}제15조 (서비스의 제공 등) {'\n'}① 회사는 현재 이용자에게 본건
          서비스와 관련한 이용료를 청구하고 있지 않으나 제3조에 따른 약관의
          개정을 통하여 이용자에게 서비스 이용료를 청구할 수 있다. {'\n'}②
          회사는 본건 서비스를 연중무휴, 1일 24시간 제공하는 것을 원칙으로 한다.
          다만, 회사는 이용자의 등급을 구분하여 이용시간, 이용횟수 등 구체적
          서비스를 차등적으로 제공할 수 있다. {'\n'}
          {'\n'}③ 회사는 컴퓨터 등 정보통신설비의 보수점검, 교체 및 고장, 장애,
          통신두절 또는 운영상 상당한 이유가 있는 경우 본건 서비스의 제공을
          일시적으로 중단할 수 있다. 이 경우 회사는 이용자에게 제13조에서 정한
          방법으로 그 내용을 사전에 통지하여야 한다. 다만, 사전에 통지할 수 없는
          부득이한 사유가 있는 경우 회사는 사후에 통지할 수 있다. {'\n'}④ 회사는
          제2항에 따른 본건 서비스의 제공 중단으로 이용자에게 발생한 손해에
          대하여 회사의 고의 또는 중대한 과실이 없는 한 책임을 부담하지 않는다.{' '}
          {'\n'}
          {'\n'}제16조 (서비스의 변경) {'\n'}① 회사는 운영상, 기술상의 문제를
          해결하고 안정적으로 본건 서비스를 제공하기 위하여, 합리적인 범위
          내에서 본건 서비스의 전부 또는 일부를 변경할 수 있다. {'\n'}② 본건
          서비스의 내용, 이용방법, 이용시간에 대하여 변경이 있는 경우, 회사는
          변경사유, 변경될 서비스의 내용 및 적용일자 등을 사전에 DamoGO 모바일
          어플리케이션 초기화면에 게시한다. 다만, 이용자의 권리, 의무 및 본건
          서비스의 이용과 관련되는 실질적인 사항을 변경할 경우에는 그 적용일자의
          7일 전부터 공지하며, 이용자에게 불리하게 본건 서비스를 변경하는
          경우에는 그 적용일자의 14일 전부터 공지한다. {'\n'}③ 회사는 이용자에게
          무료로 제공하는 본건 서비스의 전부 또는 일부를 제1항의 이유로 수정,
          중단, 변경할 수 있으며, 이에 대하여 관련 법령에 특별한 규정이 없는 한
          이용자에게 별도의 보상을 하지 않는다. {'\n'}
          {'\n'}제7장 게시물에 대한 권리관계 {'\n'}
          {'\n'}제17조 (게시물의 저작권) {'\n'}① 이용자가 DamoGO 모바일
          어플리케이션에 작성한 게시물에 저작물이 포함되어 있는 경우, 해당
          저작물의 저작권은 원저작자에게 귀속된다. {'\n'}② 이용자는 본인이
          DamoGO 모바일 어플리케이션에 작성한 게시물을 통하여 타인의 저작권 등
          권리를 침해해서는 아니 되고, 제3자가 이용자에게 이용자의 게시물이
          본인의 권리를 침해한다고 주장하며 소송 등을 제기하는 경우, 이용자는
          본인의 책임과 비용으로 해당 분쟁을 해결하고 회사를 면책시켜야 한다.{' '}
          {'\n'}③ 이용자가 DamoGO 모바일 어플리케이션에 게시하는 게시물은 본건
          서비스의 {'\n'}
          {'\n'}제공 과정 및 관련 프로모션 등에서 일반에 공개될 수 있으며, 해당
          공개를 위해 필요한 범위 내에서는 게시물이 일부 수정, 복제, 편집되어
          게시될 수 있다. 이 경우 회사는 저작권법 등 관련 법령의 규정을 준수하여
          하고, 이용자는 언제든지 회사의 고객센터 등을 통하여 해당 게시물의
          삭제, 비공개 등을 요청할 수 있다. {'\n'}④ 회사가 제3항 이외의 방법으로
          이용자의 게시물을 이용하고자 하는 경우, 회사는 제13조에서 정한
          방법으로 이용자에게 통지하여 이용자의 사전 동의를 얻어야 한다. {'\n'}
          {'\n'}제18조 (권리의 귀속) {'\n'}① 본건 서비스의 제공과 관련하여
          발생한 저작물 등 일체의 유ㆍ무형 결과물의 지적재산권은 회사에
          귀속된다. 다만, 이용자의 게시물 및 제3자와의 제휴계약에 의하여 회사에
          제공된 저작물 등은 제외한다. {'\n'}② 이용자는 본 이용약관으로 인하여
          본건 서비스를 소유하거나 본건 서비스에 관한 저작권을 보유하게 되는
          것이 아니라, 회사로부터 서비스의 이용을 허락 받는 것에 불과하므로,
          정보취득 또는 개인용도로만 본건 서비스를 이용할 수 있다. {'\n'}③
          이용자는 회사의 명시적인 사전 동의 없이 회사가 본건 서비스와 관련하여
          제공하는 텍스트, 스크립트, 그래픽, 통계자료 및 기타 본건 서비스에 관한
          일체의 자료 및 정보를 복제, 수정, 편집, 가공, 송신, 출판, 배포, 방송
          등 기타 방법에 의하여 영리 목적으로 이용하거나 제3자에게 이용, 양도,
          판매, 담보목적으로 제공하여서는 아니 된다. {'\n'}
          {'\n'}제19조 (게시물 관리) {'\n'}① 이용자가 DamoGO 모바일
          어플리케이션에 작성한 게시물에 대한 모든 책임은 이를 게시한 이용자에게
          있다. 다만, 이용자가 게시하거나 등록하는 게시물이 다음 각 호에
          해당한다고 판단되는 경우, 회사는 해당 게시물의 권리자가 요청하거나
          그러한 요청이 없더라도 관련 법령에 따라 해당 게시물을 사전통지 없이
          삭제 또는 임시조치(블라인드)할 수 있다. {'\n'}1. 다른 회원 또는
          제3자를 비방하거나 명예를 손상시키는 경우 {'\n'}2. 공공질서 및
          미풍양속에 반하는 경우 {'\n'}3. 게시물이 범죄 행위에 결부된다고
          인정되는 경우 {'\n'}4. 회사의 저작권 또는 제3자의 저작권 등 기타
          권리를 침해하는 경우 {'\n'}5. 음란물을 게재하거나 음란사이트를
          링크하는 경우 {'\n'}6. 회사로부터 사전 승인 받지 아니한 상업광고 또는
          판촉 내용을 게시하는 경우 {'\n'}7. 게시물이 해당 상품과 관련이 없는
          내용인 경우 {'\n'}8. 정당한 사유 없이 회사 또는 사업자의 영업을
          방해하는 내용을 기재하는 경우 {'\n'}9. 사업자가 자신의 업소를 홍보할
          목적으로 직접 또는 제3자(리뷰대행업체 등)를 통하여 위법 부당한
          방법으로 허위 또는 과장된 게시물을 게시하는 경우 10. 허위주문 또는
          주문취소 등 위법 부당한 방법으로 리뷰권한을 획득하고 회원 또는 제3자의
          계정을 이용하여 게시글을 게시하는 경우 11 게시물의 내용이 의미 없는
          문자 및 부호에 해당하는 경우 12. 제3자 등으로부터 권리침해신고가
          접수된 경우 13. 관련 법령에 위반된다고 판단되는 경우 14. 기타 본
          이용약관, 회사의 이용약관 및 운영정책, 기타 회사와 이용자 사이에
          체결된 계약을 위반할 우려가 있거나 위반하는 경우 {'\n'}② 회사가 게시물
          관리에 관하여 별도로 운영정책을 제정한 경우 게시물 관리에 관한
          세부절차는 정보통신망법, 저작권법 등 관련 법령이 규정한 범위 내에서 위
          운영정책에 따른다. {'\n'}
          {'\n'}제8장 이용계약의 해지 및 회사의 책임제한 {'\n'}
          {'\n'}제20조 (이용자의 이용계약 해지 등) {'\n'}① 이용자는 언제든지
          회사의 고객센터 등을 통하여 이용계약의 해지 신청을 할 수 있으며,
          회사는 관련 법령과 회사의 관련 규정 등이 정하는 바에 따라 이를 즉시
          처리하여야 한다. {'\n'}② 이용자가 이용계약을 해지하는 경우, 회사는
          관련 법령 및 회사의 개인정보처리방침에 따라 회사가 일정기간 이용자의
          개인정보를 보유하여야 하는 경우를 제외하고 즉시 회사의 서버 등
          저장장치에 저장된 이용자의 개인정보를 삭제한다. {'\n'}③ 전 항에도
          불구하고 이용자가 DamoGO 모바일 어플리케이션에 게시한 게시물은
          삭제되지 않는다. 다만, 회사는 언제든지 이용계약을 해지한 이용자의
          게시물을 삭제할 수 있다. {'\n'}
          {'\n'}제21조 (서비스 이용제한 및 회사의 이용계약 해지 등) {'\n'}①
          이용자가 다음 각 호의 사유에 해당하는 경우, 회사는 이용자에게 경고,
          일시정지 및 영구정지(이하 통칭하여 “이용제한”) 등으로 이용자의 본건
          서비스 이용을 {'\n'}
          {'\n'}단계적으로 제한하거나 이용계약을 해지할 수 있으며, 이용자는
          회사에게 법적 책임을 부담한다. {'\n'}1. 이용자가 관련 법령, 본
          이용약관, 회사의 이용약관 및 운영정책, 기타 회사와 이용자 사이에
          체결된 계약에서 정한 의무를 이행하지 않는 경우. {'\n'}2. 이용자가 본건
          서비스와 관련하여 위법ㆍ부당한 행위를 한 경우 {'\n'}② 회사가 이용자의
          본건 서비스 이용을 제한한 후에도, 이용자가 이용제한의 원인이 된 행위를
          2회 이상 반복하거나 7일 이내에 그 사유를 시정하지 아니하는 경우에
          회사는 이용자와의 이용계약을 해지할 수 있다. {'\n'}③ 회원이 계속해서
          1년 이상 DamoGO 모바일 어플리케이션 회원계정에 로그인하지 않는 경우,
          회사는 회원정보의 보호 및 운영의 효율성을 위하여 회원의 본건 서비스
          이용을 제한할 수 있다. {'\n'}④ 본 조에 따른 이용제한의 세부내용과
          관련하여 회사가 별도로 이용제한정책 또는 운영정책을 제정하는 경우
          이용자는 이에 따른다. {'\n'}⑤ 회사가 본 조에 따라 이용자의 본건
          서비스의 이용을 제한하거나 이용자와의 이용계약을 해지하는 경우, 회사는
          제13조에서 정한 방법에 의하여 회원에게 통지하여야 한다. {'\n'}⑥
          이용자는 본 조에 따른 이용제한에 대하여 회사가 정한 절차에 따라
          이의신청을 할 수 있다. 이 때 회사가 이용자의 이의가 정당하다고
          인정하는 경우, 회사는 즉시 이용자의 본건 서비스에 관한 이용을
          재개하여야 한다. {'\n'}⑦ 본 조에 따라 이용제한이 되는 경우, 이용자가
          본건 서비스의 이용을 통하여 획득한 혜택 등은 모두 이용중단 되거나
          소멸되며, 회사는 이에 대하여 별도의 보상을 하지 않는다. {'\n'}
          {'\n'}제22조 (책임제한 등) {'\n'}① 회사는 사업자와 이용자 간의
          상품거래를 중개하는 플랫폼 서비스만을 제공할 뿐, 상품을 판매하는
          당사자가 아니고 상품에 대한 정보(품질, 크기 및 수량 등) 및 하자 등에
          대한 책임은 사업자에게 있으며, 회사는 사업자의 고의 또는 과실로
          이용자에게 발생한 손해에 대하여 어떠한 책임도 부담하지 않는다. {'\n'}②
          사업자의 재량적 판단과 재료의 수급현황 등에 따라 일자 및 시간 별로
          이용자가 DamoGO 모바일 어플리케이션을 통하여 구매할 수 있는 상품의
          종류 및 수량은 달라질 수 있으며, 이로 인하여 이용자가 원하는 일시에
          원하는 상품을 구매하지 못한다고 하더라도 회사는 이에 대하여 책임이
          없다. {'\n'}
          {'\n'}③ 이용자는 사업자가 판매하는 상품에 알레르기 유발물질이 포함되어
          있는지 자발적으로 확인하여야 하며, 이용자가 이를 소홀히 하여 알레르기
          유발물질이 포함되어 있는 상품을 구매하고 손해를 입은 경우에 회사는
          이에 대하여 책임이 없다. {'\n'}④ 회사는 이용자 및 사업자가 게재한
          이용후기, 맛집 평가, 사진 등의 정보에 관한 신뢰도, 정확성에 대해서는
          책임이 없다. {'\n'}⑤ 회사는 제3자가 본건 서비스 내 화면 또는 링크된
          웹사이트를 통하여 광고한 제품 또는 서비스의 내용과 품질에 대하여
          감시할 의무나 기타 어떠한 책임도 없다. {'\n'}⑥ 회사가 천재지변 또는
          이에 준하는 불가항력으로 이용자에게 본건 서비스를 제공할 수 없는 경우,
          회사는 이로 인하여 이용자에게 발생한 손해에 대하여 책임을 부담하지
          않는다. {'\n'}⑦ 이용자의 귀책사유로 해당 이용자의 본건 서비스 이용에
          장애가 발생한 경우, 회사는 고의 또는 중과실이 없는 한 이로 인하여
          이용자에게 발생한 손해에 대하여 책임을 부담하지 않는다. {'\n'}⑧
          이용자간 또는 이용자와 제3자 상호간에 본건 서비스를 매개로 하여 거래
          등을 한 경우, 회사는 고의 또는 중과실이 없는 한 위 거래로 인하여
          이용자 또는 제3자에게 발생한 손해에 대하여 어떠한 책임도 부담하지
          아니하고, 이용자는 이와 관련하여 소송 등 분쟁이 발생한 경우 본인의
          비용으로 문제를 해결하고 회사를 면책시켜야 한다. {'\n'}⑨ 본건 서비스
          중 회사가 무료로 제공하는 서비스와 관련하여서는, 회사는 관련 법령에
          특별한 규정이 없는 한 이용자 또는 제3자에게 어떠한 책임도 부담하지
          않는다. {'\n'}⑩ 회사, 회사의 임직원 및 대리인은 고의 또는 중대한
          과실이 없는 한 DamoGO 모바일 어플리케이션 서버에 대한 제3자의 불법적인
          접속 또는 불법적인 이용을 방지하거나 예방하는 과정에서 발생하는 이용자
          및 제3자의 손해에 대하여 책임이 없다. {'\n'}⑪ 회사는 고의 또는 중대한
          과실이 없는 한 제3자가 본건 서비스를 이용하여 불법적으로 전송,
          유포하거나 또는 전송, 유포되도록 한 모든 바이러스, 스파이웨어 및 기타
          악성 프로그램으로 인한 손해에 대하여 책임이 없다. {'\n'}
          {'\n'}제23조 (준거법 및 분쟁해결) {'\n'}① 본 이용약관, 회사의 이용약관
          및 운영정책, 기타 회사와 이용자 사이에 체결된 계약은 대한민국 법률에
          의해 규율 되고 그에 따라 해석된다. {'\n'}② 회사는 이용자가 제기하는
          정당한 의견이나 불만을 반영하고 그 피해를 보상처리하기 위하여 고객상담
          및 피해보상처리기구를 설치・운영하며, 불만이나 분쟁을 해결하기 위한
          기준을 DamoGO 모바일 어플리케이션에 게시한다. {'\n'}③ 회사는 제2항에
          의하여 제기된 이용자의 불만이나 분쟁에 대하여 그 원인 등을 조사하여
          3영업일 이내에 진행 경과를 이용자에게 알리고 10영업일 이내에 조사 결과
          또는 처리방안을 이용자에게 알려야 한다. {'\n'}④ 본 이용약관 및 본건
          서비스와 관련하여 발생하는 분쟁에 대하여, 회사와 이용자는 우선 상호
          합의에 의하여 위 분쟁이 해결되도록 적극 노력하여야 하고, 만약 양
          당사자가 원만한 합의에 이르지 못할 경우 회사와 이용자 간에 발생한
          전자상거래 분쟁에 관한 소송은 제소 당시의 이용자의 주소에 의하고,
          주소가 없는 경우에는 거소를 관할하는 지방법원의 전속관할로 한다. 다만,
          제소 당시 이용자의 주소 또는 거소가 분명하지 않거나 외국 거주자의
          경우에는 민사소송법상의 관할법원에 의한다. {'\n'}
          {'\n'}[부칙] {'\n'}1. 본 이용약관은 2019 년 1월 1일부터 시행된다.
        </Text>
      )
    } else {
      List = (
        <Text style={styles.mainText}>
          General Terms of Use {'\n'}
          {'\n'}Chapter 1 General Provision {'\n'}
          {'\n'}Article 1 (Purpose) The purpose of these General Terms of Use
          (hereinafter referred to “Terms”) is to set forth the rights and
          obligations between DamoGO Co., Ltd. (hereinafter referred to as
          &quot;Company&quot;) and the user and other matters required in
          relation to the services on the DamoGO mobile applications
          (hereinafter referred to as &quot;Service&quot;) which the Company
          provides to the user. The Terms shall be applied to the electronic
          commerce using PC communication, etc. between the Company and the user
          unless it is against its nature. {'\n'}
          {'\n'}Article 2 (Definition) The terms used in the Terms shall be
          defined as follows. {'\n'}1. “Company” as the one that manages the
          DamoGO mobile application refers to the party that entered into the
          User Agreement on the Service with a user according to the Terms.{' '}
          {'\n'}2. &quot;User&quot; refers to the member and non-member who
          enters into the User Agreement on the Service with the Company and
          purchases the merchandise in DamoGO mobile application in accordance
          with the Terms. {'\n'}3. “Member&quot; refers to those who signed up
          the DamoGO mobile application as a member by providing the personal
          information to the Company, continue to receive the information on the
          Service from the Company and use the Service continuously. {'\n'}4.
          “Non-Member&quot; refers to those who use the Service without signing
          up the DamoGO mobile application {'\n'}5. “Operator(s)&quot; refers to
          one(s) who sells the merchandise to a user through the operator
          platform of DamoGO. {'\n'}6. “User Agreement&quot; refers to the
          agreement on use of the Service made with the contents of the Terms
          between the Company and the user. {'\n'}7. “DamoGO mobile
          application&quot; refers to the mobile application for a user to
          purchase the merchandise such as foods, etc. from the operator at the
          discounted price determined by the operator and the virtual business
          premise established and provided by the Company using the information
          and communication facilities such as computer, etc. to ensure the
          above transactions are available. {'\n'}8. “ID&quot; refers to the
          combinations of characters or numbers established by the member and
          approved by the Company to ensure the Company can identify members and
          make the Service available to the members. {'\n'}9. “Password&quot;
          refers to the combinations of characters or numbers established by a
          member and approved by the Company to ensure the Company may identify
          whether such a member was granted of ID and to protect the personal
          information of the member. 10. “Posting&quot; refers to the codes,
          characters, audio, photos, videos, various files, links, etc.
          registered on the DamoGO mobile application in using the Service by a
          user. {'\n'}
          {'\n'}Article 3 (Posting and Revision of the Terms) {'\n'}① The
          Company shall post the Terms, trade name and name of representative,
          address of premise (including the address where the consumer&#39;s
          complaint may be handled), telephone number, e-mail address, business
          registration number, telemarketing business filing number, trade name
          of hosting service provider, etc. on the initial screen of the DamoGO
          mobile application to ensure a user can identify them easily. However,
          it is allowed that a user can see the contents of the Terms through
          the linked screen. {'\n'}② The Company shall provide a separate link
          or pop-up window and obtain confirmation of a user before a user agree
          to the Terms to ensure a user may understand the important contents
          including withdrawal of application, shipping responsibility and
          refund conditions {'\n'}③ The Company may revise the Terms anytime to
          the extent that it does not violate the related laws such as Act on
          the Regulation of Terms and Conditions, Act on the Promotion of
          Information and Communications Network Utilization and Information
          Protection, etc. (hereinafter referred to &quot;Information and
          Communications Network Act), Framework Act on Electronic Documents and
          Transactions, Digital Signature Act, Act on the Consumer Protection in
          the Electronic Commerce Transactions, etc. (hereinafter referred to
          &quot;Electronic Commerce Transaction Act), Framework Act on
          Consumers, etc. {'\n'}④ In the event of revision of the Terms, the
          Company shall inform users of the application date, reason and major
          contents of revised Terms in the manner stated in clause 1 at least
          from 14 days to the day before the effective date of the Terms.
          However, if the contents of the revised Terms are unfavorable to the
          member, the Company shall notify the application date, reason and
          major contents of the revised Terms to each member in the manner
          stated in Article 13 in addition to above notification. {'\n'}⑤ The
          Company shall include in the above notice or notification the contents
          that if a member fails to express consent or rejection on the revised
          Terms explicitly within 14 days, the member deemed to have expressed
          his/ her consent on the revised Terms as soon as the above period is
          elapsed. {'\n'}⑥ If a member does not consent to the revised Terms,
          the Company shall not apply the revised Terms to the member and, in
          this case, the member may terminate the User Agreement. However, if
          there are special reasons for the Company not to apply the Terms
          before revision including managerial reasons, the Company may
          terminate the User Agreement with a member. Article 4 (Enactment and
          Interpretation of the Terms and the Operating Policy) {'\n'}① The
          Company may enact a separate service agreement or operating policy for
          the diverse individual services provided by the Company in addition to
          the Terms. {'\n'}② Regarding the individual service under clause 1
          above, the general terms of use or the operating policy thereto shall
          prevail over the Terms, and the Terms shall be applied complementarily
          to the extent not contrary to the provisions and intents of such
          general terms of use or operating policy. {'\n'}③ Any matter not set
          forth in or in conflict to general terms of use or operating policy
          and the Terms shall be in accordance with the related laws of the
          Republic of Korea and, if there is no such related law or regulation,
          in accordance with the commercial practices in the Republic of Korea.{' '}
          {'\n'}④ If any provision in the Terms may becomes invalid or
          unenforceable due to violation of the related law, the meaning of such
          a provision shall be modified or adjusted into a valid and enforceable
          provision considering the reasonable intents of the Company and the
          user and the effect of the provision. If the modification or
          adjustment of the provision is not possible or it becomes invalid or
          not executable finally by the order of the court order, the remaining
          provisions shall be valid to the extent that their effects may be
          maintained considering the reasonable intents of the Company and the
          user. {'\n'}
          {'\n'}Chapter 2 User Agreement {'\n'}
          {'\n'}Article 5 (Execution of User Agreement and Term) {'\n'}① The
          User Agreement shall be concluded by approval of the Company on the
          application after the user (hereinafter &quot;Applicant&quot;) agrees
          with the provisions of the Terms and sign up by filling in the user
          information on the membership application form prescribed by the
          Company. However, the Company and the applicant may execute the
          special Terms or individual agreement, which contains more detailed
          provisions, as the contents of User Agreement in executing the User
          Agreement. {'\n'}② The Company may refuse approval on the application
          of the applicant in any following cases: {'\n'}1. If an applicant had
          lost the user qualification in the past under the Terms. However, if
          the Company approves resign-up of the applicant, it shall be an
          exception. {'\n'}2. If an applicant does not use their real name or
          uses the name of another in sign-up {'\n'}3. If an applicant provides
          false information or fails to provide the information required by the
          Company. {'\n'}4. If the e-mail address or mobile phone number of an
          applicant is the same with that of the person who already has entered
          into the User Agreement. {'\n'}5. If the applicant made an application
          contrary to the provisions of the Terms or in an illegal or unfair way{' '}
          {'\n'}③ The Company may request verification of the real name to the
          applicant through a specialized institution related to the application
          and the applicant shall respond to such a request. {'\n'}④ The Company
          may withhold the approval under clause 1 if it determines it is
          difficult to provide the normal service to a user due to the technical
          or operational problem related with the Service hereunder. {'\n'}⑤ If
          the Company rejects or withholds approval of the applicant&#39;s
          application in accordance with clause 2 or clause 4, the Company shall
          inform the applicant of such a fact {'\n'}⑥ The User Agreement is
          deemed to be effective when the Company approves the application and
          display “Application Completed” on the application process or the
          approval of the Company arrives to the applicant. However, if it is
          determined otherwise by a separate agreement, it is deemed to be
          effective on the date set forth in such agreement. {'\n'}⑦ In
          principle, the term of the User Agreement shall be until either the
          Company or the user terminates the User Agreement but both parties may
          determine the term and the conditions differently through a separate
          agreement. {'\n'}⑧ On termination of the User Agreement, the Company
          and the user shall be relieved of the rights and obligations under the
          User Agreement. However, if there is any outstanding trade payable or
          other liability between both parties, the User Agreement shall
          continue to be effective and both parties are bound to the User
          Agreement to such extent. {'\n'}
          {'\n'}Article 6 (Order and Payment) {'\n'}① The sales contract between
          a user and the operator shall be concluded when a user expresses to
          place an order by consenting to the sales condition on the merchandise
          suggested by the operator and the operator accept it. {'\n'}② The
          Company shall verify and provide the name of operator, name of
          representative, address, telephone number, e-mail address, online
          business filing number and matters to verify it, business registration
          number, etc. to a user until the order is completed. {'\n'}③ The
          Company may not approve the order of a user if it may fall into any of
          following paragraphs. However provided, if the agreement is made with
          a minor, the Company shall notify that a user or his/ her legal
          representative may cancel the agreement if the consent of the legal
          representative is not obtained. {'\n'}1. If false information, an
          omission or a clerical error is included in the order. {'\n'}2. If a
          minor purchases the merchandise prohibited under the Juvenile
          Protection Act including alcohol {'\n'}3. If it is determined that
          acceptance of the order causes the technical problem to the Company
          significantly {'\n'}④ When the Company receives an order for a
          merchandise transaction from a user, it shall provide the user an
          order receipt and availability of the merchandise as soon as possible.{' '}
          {'\n'}⑤ The user may make a payment for the purchased merchandise in
          the following or similar manners. {'\n'}1. Various account transfers
          such as phone banking, internet banking, mail banking, etc. {'\n'}2.
          Various card payment such as prepaid card, debit card, credit card,
          etc. {'\n'}3. Online deposit without a bankbook. {'\n'}4. Payment with
          the points granted by the Company such as mileage, etc. {'\n'}5.
          Payment with gift cards that are issued under the contract with the
          Company or accepted by the Company. {'\n'}6. Payment by other
          electronic means {'\n'}⑥ If it is necessary for the Company to provide
          the personal information of a user to any third party including an
          operator, it shall inform a user of the followings and get the consent
          of the user. {'\n'}1. Those who will receive the personal information.{' '}
          {'\n'}2. The purpose of using personal information by those who will
          receive the personal information. {'\n'}3. Type of personal
          information that will be provided. {'\n'}4. Period of retaining and
          using the personal information by those who receive the personal
          information. {'\n'}⑦ If the Company consign processing of the
          user&#39;s personal information to a third party, it shall inform the
          user of matters stated in following paragraphs and obtain the consent
          of the user. However, the Company may substitute the procedure for
          getting consent by informing the privacy policy in the manners set
          forth in the Information and Communications Network Act. {'\n'}1.
          Those that are consigned to process the personal information {'\n'}2.
          Details of the service consigned to process the personal information.{' '}
          {'\n'}⑧ The Company shall take the measures to ensure a user can
          verify the payment details on the screen of DamoGO mobile application
          and may retain the payment details for a certain period in accordance
          with Electronic Commerce Transaction Act. {'\n'}
          {'\n'}Article 7 (Cancellation and Refund) {'\n'}① The provisions of
          cancellation and refund of the merchandise shall comply with the
          related laws such as the Electronic Commerce Transaction Act, etc. For
          any eligible refund, the user must contact the Company customer
          service. However, the cancellation and refund shall not be allowed in
          following cases: {'\n'}1. In the event that the user cancels an order,
          the service provider suffers irreparable damages after the cooking has
          started. Because of this, the user cannot cancel the order if it is
          more than 20 minutes after the purchase is made on the app. {'\n'}2.
          If a user fails to pick up the merchandise within the Operator’s
          allotted time frame. In this case the store is entitled to sell the
          merchandise to another party, without any liability to the user, or do
          with it as they see fit. {'\n'}② The Company and the operator may
          determine separate provisions for cancellation and refund and in this
          case, the separate agreement or provisions for cancellation and refund
          shall prevail over the Terms. {'\n'}③ The Company shall immediately
          inform a user of the reasons for the following and take the necessary
          steps for a refund when a payment has already been made and the user’s
          order is cancelled: {'\n'}1. When a user cancels the order of the
          merchandise paid according to this Article and the operator accepts it{' '}
          {'\n'}2. If merchandise ordered and paid cannot be provided due to
          reasons such as sold-out or mistake in quantity. {'\n'}④ The
          cancellation and refund under this Article shall be processed after
          verification with the operator, and it takes times to complete the
          process in accordance with the refund criteria of the credit card
          company or mobile carrier {'\n'}
          {'\n'}Chapter 3 (Obligations of the Company) {'\n'}
          {'\n'}Article 8 (Obligations Related to the Service) {'\n'}① The
          Company shall not breach the related laws and the Terms and make best
          effort to provide the Service continuously and stably to the user.{' '}
          {'\n'}② If the Company considers an issue of a user related to use of
          the Service to be valid, the Company shall handle it immediately and
          inform the user of its progress and results. {'\n'}③ If the Company
          receives user feedback related to sale of an operator&#39;s
          merchandise through the DamoGO mobile application, the Company shall
          deliver such feedback to the operator. {'\n'}
          {'\n'}Article 9 (Obligation of Personal Information Protection) {'\n'}
          ① The Company shall protect the personal information of a user as set
          forth in the related laws including the Information and Communications
          Network Act and the Use and Protection of Credit Information Act.{' '}
          {'\n'}② The Company shall have the security system for protection of
          the person information (including credit information) to ensure a user
          can use the Service safely, and notify and comply with the privacy
          policy on the initial screen of the DamoGO mobile application.
          However, the specific contents of privacy policy shall be shown on the
          linked screen. {'\n'}③ Regarding the use and protection of personal
          information, the related laws stated in clause 1 and the privacy
          policy shall be applied. However, the privacy policy of the Company
          shall be applied within the official site of the Company such as
          DamoGO operator platform and shall not be applied to any site linked
          to the official site of the Company. {'\n'}
          {'\n'}Chapter 4 (Obligation of Members and Non-members) {'\n'}
          {'\n'}Article 10 (Obligations on Management of ID and Password) {'\n'}
          ① A member shall be responsible for managing his/ her ID and password
          and shall not allow a third party to use his/ her ID and password.{' '}
          {'\n'}② If ID of a member is against the public order and good morale
          or causes a third party to misunderstand the ID of the Company or
          administrator as that of the Company, the Company may restrict the use
          of such ID and, in this case, the member shall follow it. {'\n'}③ If a
          member finds out his/ her ID and/ or password is illegally used or
          used by a third party, the member shall inform the Company of such a
          fact immediately and follow the procedure prescribed by the Company.{' '}
          {'\n'}④ Related to the case described in clause 3, the Company shall
          not be responsible for any loss or damage incurred to a member due to
          failure of informing the Company of such a fact or failure of
          following the procedure prescribed by the Company even if informed to
          the Company unless it is caused by willful act or gross negligence of
          the Company. {'\n'}
          {'\n'}Article 11 (Prohibitions and Corrective Actions) {'\n'}① A user
          shall not make followings: {'\n'}1. Acts under Articles 5(2)(2),
          5(2)(3) and Article 5(2)(3) {'\n'}2. Use of other’s personal
          information without permission {'\n'}3. Infringement on intellectual
          property rights of the Company or any third-party including copyright{' '}
          {'\n'}4. Defamation or insult to the Company or a third party {'\n'}5.
          Obstruction to the business of the Company or a third party. {'\n'}6.
          Posting or disclosing any obscene or violent sign, voice, picture,
          video or others against the public order and good morale on the DamoGO
          mobile application. {'\n'}7. Abuse, violent language and sexual
          harassment during consulting with customer center {'\n'}8. Breach of
          Article 10(1) {'\n'}9. Any act under Article 19(1) 10. Reproduction,
          disassembly, imitation, or modification of the Service through reverse
          engineering, decompiling, disassembling and other processing
          activities 11. Violation of the related laws, the Terms, general use
          terms of the Company, operating policy, and other separate agreements
          between the Company and the user 12. Other illegal and unfair acts
          related to the Service. {'\n'}② If the Company requests correction of
          a specific act to a user for the smooth operation of the Service, the
          user shall comply with it. {'\n'}
          {'\n'}Chapter 5 Inspection of Member Information and Provision of
          Information on Member {'\n'}
          {'\n'}Article 12 (Inspection and Correction of Member Information){' '}
          {'\n'}① A member may check and edit his/her own member information
          through the member information management screen of the DamoGO mobile
          application at anytime. However, the real name, ID, etc. required for
          the management of the Service cannot be edited. {'\n'}② In the event
          of changes to the member information that was provided when entering
          into the User Agreement, the member shall correct the information
          directly on the DamoGO mobile application or inform it to the customer
          service center of the Company. {'\n'}③ The Company shall not be
          responsible for any loss or damage incurred to the member by failing
          to inform the Company of the changes described in clause 2 unless it
          is caused by the willful act or gross negligence of the Company.
          Article 13 (Notice) {'\n'}① A notice to a user by the Company may be
          sent to the e-mail address, telephone number (including mobile phone
          number), address provided by the user, agreement screen at the time of
          login to the DamoGO mobile application, and other means unless
          otherwise set forth in the Terms or separate agreement. {'\n'}② The
          Company may post the notification at the bulletin board on the DamoGO
          mobile application more than 7 days in lieu of giving a notice under
          clause 1 to all users. However provided, the matters materially
          affecting the transaction of the user shall be notified individually.{' '}
          {'\n'}③ A user shall provide to the Company the accurate information
          on the e-mail address, telephone number (including mobile phone
          number), address, etc. and update the information according to the
          methods set forth in Article 12 and check the notification sent by the
          Company from time to time. {'\n'}
          {'\n'}Article 14 (Provision of Information and Posting of
          Advertisement) {'\n'}① The Company may provide the information
          required to the user by posting it on the bulletin board of the DamoGO
          mobile application, sending it through e-mail, etc. However, a user
          may refuse receipt of e-mail sent by the Company anytime except the
          information related to the transaction, answer for a customer inquiry,
          etc. {'\n'}② If the Company intends to send the information for the
          purpose of marketing to the user by telephone, e-mail, fax, etc., the
          Company shall comply with the related laws such as the Information and
          Communications Network Act by obtaining a prior consent of a user and
          the user may refuse to receive e-mail containing advertisements
          according to the procedure prescribed by the Company. {'\n'}
          {'\n'}Chapter 6 Provision and Change of the Service {'\n'}
          {'\n'}Article 15 (Provision of the Service) {'\n'}① The Company
          currently does not charge a service fee related to the Service to
          users but may charge the service fee to a user through the amendment
          of the Terms according to Article 3. {'\n'}② In principle, the Company
          shall provide the Service 24 hours a day throughout the year. However,
          the Company can restrict the use based on a user not complying with
          the terms of this agreement. {'\n'}③ If the Company has reasons such
          as maintenance, replacement, failure, problem of communication
          equipments, communication failure, or operational problem, etc., the
          Company may suspend to provide the Service temporarily. In this case,
          the Company shall notify detailed information to a user in advance as
          set forth in Article 13. However, if there is any inevitable reason
          not to notify in advance, the Company may notify it subsequently.{' '}
          {'\n'}④ The Company shall not be responsible for any damage or loss
          incurred to a user by suspension of the Service according to clause 2
          unless it is caused by the willful act or gross negligence of the
          Company. {'\n'}
          {'\n'}Article 16 (Change of Service) {'\n'}① In order to solve the
          operational and technical problem and to provide the Service stably,
          the Company may change all or part of the Service to the reasonable
          extent. {'\n'}② In the event of any change in the contents of the
          Service, use method and time to use, the Company shall post the reason
          of change, details of the Service to be changed, application date,
          etc. on the initial screen of the DamoGO mobile application. However,
          in the event of any change in the rights and obligation of the user
          and/ or the substantial matters related to the use of the Service, the
          Company shall notify it at least 7 days before the application date
          and, if the Service is changed unfavorably to the user, notify it at
          least 14 days before the application date. {'\n'}③ The Company may
          correct, suspend and change all or part of the Service that is
          provided to the user free of charge and shall not make a separate
          compensation to a user unless there is a specific provision under the
          related laws. {'\n'}
          {'\n'}Chapter 7 Relationship of Rights on Postings {'\n'}
          {'\n'}Article 17 (Copyrights on Postings) {'\n'}① If a work is
          included in the posting prepared by a user in the DamoGO mobile
          application, the copyrights of the relevant work shall belong to the
          original copyright holder. {'\n'}② A user shall not infringe the
          tights of the others such as copyrights through postings prepared in
          the DamoGO mobile application and, if a third party files a lawsuit
          claiming that the posting of the user infringes his/ her rights, the
          user shall resolve such a dispute at his/her responsibility and cost,
          and indemnify and hold harmless the Company from any liability. {'\n'}
          ③ The posting of a user on the DamoGO mobile application may be
          disclosed to the general public in the process of providing the
          Service and related promotion, etc. and may be posted after
          correction, reproduction, and edition in part to the extent required
          for the disclosure. In this case, the Company shall comply with the
          provisions of related laws including the Copyrights Act, and the user
          may request deletion, nondisclosure, etc. of the relevant posting
          through the customer service center of the Company, etc. anytime.{' '}
          {'\n'}④ If the Company intends to use a posting of a user in the
          manner other than set forth in Article 13, it shall inform the user in
          advance and obtain a prior consent of such a user. {'\n'}
          {'\n'}Article 18 (Ownership) {'\n'}① All content, whether tangible or
          intangible, including intellectual property rights, generated or
          derived in relation to the Service hereunder shall belong to the
          Company. However, the works provided to the Company through postings
          of the user and in accordance with the tie- up contract with a third
          party shall be excluded. {'\n'}② Since a user does not possess the
          Service or hold the copyrights on this service under the Terms but is
          just granted to use the Service by the Company, a user may use the
          Service for the purpose of obtaining the information or for the
          personal purpose. {'\n'}③ The user shall not use for profit-taking or
          assign, transfer, sell or pledge to a third party text, script,
          graphics, statistical data and any information related to the Service
          through reproduction, correction, edition, processing, transmit,
          distribution, broadcasting or other methods. {'\n'}
          {'\n'}Article 19 (Management of Postings) {'\n'}① A user shall be
          responsible for the posting prepared in DamoGO mobile application by
          him/ her. However, if the Company is determined the posting registered
          or posted by a user may fall into any of following paragraphs in its
          discretion, the Company may delete or take a temporary measure (blind)
          the posting without a prior notice when the right holder requests or
          according to the related law even if such a request is not made.{' '}
          {'\n'}1. If it slanders or defames other members or a third party{' '}
          {'\n'}2. If it is against the public order and good morale {'\n'}3. If
          the posting is connected to a criminal act. {'\n'}4. If it infringes
          the copyrights of the Company, intellectual property rights of a third
          party or other rights. {'\n'}5. If obscene material is posted or it is
          linked to the pornographic site {'\n'}6. If commercial advertising or
          promotional content is posted without a prior approval of the Company{' '}
          {'\n'}7. If the posting is not related to the applicable merchandise{' '}
          {'\n'}8. If content interfering the business of the Company or
          operator are posted without any justifiable reason {'\n'}9. If the
          operator posts false or exaggerated postings with any illegal or
          unfair manner directly or through a third party (review agency, etc.)
          for promoting the business. 10. If the posting is made using the
          account of a member or a third party by obtaining the right to review
          in illegal or unfair manner such as false order or cancellation of
          order, etc. 11 If the contents of posting are the meaningless
          character and signs. 12. If a report of infringement on rights is
          received from a third party 13. If it is determined that it violates
          the related laws. 14. If it violates or is likely to violate the
          Terms, general terms of use and the operating policy of the Company,
          and any other contracts made between the Company and the user. {'\n'}②
          If the Company enacts the separate operating policy on the management
          of postings, the detailed procedure for the management of postings
          shall be in accordance with the operating policy above to the extent
          set forth in the related laws including the Information and
          Communications Network Act and Copyright Act. {'\n'}
          {'\n'}Chapter 8 Termination of User Agreement and Limitation of the
          Company's Liability {'\n'}
          {'\n'}Article 20 (Termination of User Agreement by User) {'\n'}① A
          user may request the termination of User Agreement through the
          customer service center of the Company anytime and the Company shall
          process it immediately as set forth in the related laws and the rules
          of the Company. {'\n'}② If the user terminates the User Agreement, the
          Company shall delete the personal information stored in the storage
          device of the Company such as server except the case that the Company
          is required to retain the personal information of the user for a
          certain period in accordance of the related laws and the privacy
          policy of the Company {'\n'}③ Notwithstanding the clause above, the
          posting prepared in the DamoGO mobile application by the user shall
          not be deleted. However, the Company may delete the postings of the
          user who terminated the User Agreement anytime. Article 21 (Limitation
          of Service Use and Termination of User Agreement by the Company){' '}
          {'\n'}① If the user may fall into any of following paragraphs, the
          Company may limit the user to use the Service step by step through
          warning, temporary suspension or permanent stop (hereinafter
          collectively referred to &quot;Restriction of the Service&quot;), etc.
          or terminate the User Agreement and the user shall bear the legal
          liabilities to the Company: {'\n'}1. If the user does not fulfill the
          obligations set forth in the related laws, the Terms, the general
          terms and the operating policy of the Company, and other agreements
          made between the Company and the user. {'\n'}2. If the user commits
          any illegal or unfair act related to the Service {'\n'}② If the user
          repeats the act that caused the restriction of the Service, more than
          2 times or fails to correct the cause within 7 days after the Company
          restricted the user to use the Service, the Company may terminate the
          User Agreement with such user. {'\n'}③ If the member fails to log in
          the member&#39;s account of the DamoGO mobile application more than 1
          year continuously, the Company may restrict the user to use the
          Service for the protection of member information and the operational
          efficiency. {'\n'}④ If the Company enacts a separate service
          restriction policy or the operating policy related to the detailed
          contents of service restrictions according to this Article, the user
          shall comply with it. {'\n'}⑤ If the Company restricts the use of the
          Service by the user or terminate the User Agreement with the user
          according to this Article, the Company shall inform the member
          according to the manner set forth in Article 13. {'\n'}⑥ The user may
          make an appeal on the service restriction under this article to the
          Company in accordance with the procedure prescribed by the Company. If
          the Company recognizes the appeal of the user is reasonable, the
          Company shall resume the service to the user {'\n'}
          {'\n'}immediately. {'\n'}⑦ If the Service is restricted according to
          this Article, the benefit acquired by the user from using the Service
          shall be suspended or expired and the Company shall not make a
          separate compensation thereto. Article 22 (Limitation of Liability){' '}
          {'\n'}① The Company only provides the platform service to mediate the
          merchandise trade between the operator and the user, is not a party of
          selling the merchandise, the responsibility for the information
          (quality, size and quantity, etc.) and defects of the merchandise
          shall be borne by the operator, and the Company shall not take any
          responsibility for the damage to the user incurred by intentional act
          or negligence of the operator. {'\n'}② The type and quantity of
          merchandise that can be purchased by the user through the DamoGO
          mobile application may be varied according to the date and time
          depending on the discretion of the operator and the supply-demand of
          materials, and the Company shall not take any responsibility if the
          user cannot purchase the desired merchandise at the desired time and
          date. {'\n'}③ The user shall voluntarily verify whether the
          merchandise sold by the operator contains any allergen and the Company
          shall not be responsible for the any loss or damage incurred due to
          purchase of the merchandise containing allergens arisen from the
          user’s negligence. {'\n'}④ The Company shall not be responsible for
          the reliability and accuracy on the information posted by the user or
          the operator such as reviews after use, evaluations on restaurants,
          photos, etc. {'\n'}⑤ The Company shall not have any obligation to
          monitor the merchandise advertised on any screen within the Service or
          linked websites by a third party and the contents and quality of their
          service or other responsibilities. {'\n'}⑥ If the Company is not able
          to provide the Service to the user by natural disaster or force
          majeure, the Company shall not be responsible for the damage incurred
          to the user therefrom. {'\n'}⑦ If any problem occurs in using the
          Service due to a reason attributable to the user, the Company shall
          not be responsible for any loss or damage incurred to the user unless
          it is caused by the willful misconduct or gross negligence of the
          Company. {'\n'}⑧ If any transaction is made between users or between a
          user and a third party through the Service, the Company shall not be
          responsible for any loss or damage incurred to the user or a third
          party by such a transaction between them unless it is caused by the
          intentional misconduct or gross negligence of the Company and any
          dispute including lawsuit related thereto shall be resolved by the
          user at its expense and indemnify the Company. {'\n'}⑨ Regarding the
          service provided by the Company that is free of charge out of the
          Service, the Company shall not take any responsibility to the user or
          a third party unless otherwise set forth in provisions of the related
          laws. {'\n'}⑩ The Company, its officers and employees and agents shall
          not be responsible for the damage incurred to the user or a third
          party arisen in the process of preventing the illegal access to or
          illegal use of the DamoGO mobile application server unless it is
          caused by the intentional misconduct or gross negligence of the
          Company, its officers and employees and agents. {'\n'}⑪ The Company
          shall not be responsible for the damage caused by virus, spyware and
          any other malicious program, which are transmitted, distributed or
          caused to be transmitted or distributed by a third party using the
          Service unless it is caused by the willful misconduct or gross
          negligence of the Company. Article 23 (Governing Law and Dispute){' '}
          {'\n'}
          {'\n'}① The Terms, the general terms of use or the operating policy of
          the Company and other contracts made between the Company and the user
          shall be governed by and interpreted with the laws of the Republic of
          Korea {'\n'}② In order to reflect the reasonable opinion or complaint
          of the user or compensate damage, the Company shall establish and
          manage a customer service contact area and post the criteria to handle
          the complaint and dispute on the DamoGO mobile application. {'\n'}③
          The Company shall investigate the cause, etc. of a customer&#39;s
          complaint or dispute, inform the user of the progress within 3
          business days and also inform the user of the investigation results or
          the measure within 10 business days. {'\n'}④ Any dispute arisen from
          or related with the Terms and the Service shall be actively resolved
          first amicably between the Company and the user and, if an agreement
          is not reached, both parties shall submit the lawsuit on e-commerce
          dispute to the district court having jurisdiction on the user&#39;s
          address at the time of filing the suit or, if the address of the user
          is not available, to the district court having jurisdiction on the
          residence. However, if the address or resident of the user at the time
          of filing suit is not clear or the user has the residence in a foreign
          country, it shall be submitted to the competent court under the Civil
          Procedure Act. [Supplementary Provision] {'\n'}1. The Terms shall come
          into effect from January 1, 2018.
        </Text>
      )
    }

    return (
      <View style={Styles.common.mainContainer}>
        <Header style={styles.headerText} title={thisName} left="back" />
        <ScrollView contentContainerStyle={{flexGrow: 1, width: fullWidth}}>
          <View style={styles.body}>{List}</View>
        </ScrollView>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  body: {
    margin: 20
  },
  mainText: {
    marginTop: 5,
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: 12
  }
})
