const roster = [
            { id: 'c1', name: 'Tom', url: 'https://i.pinimg.com/736x/db/d4/2a/dbd42a105be5cd57fa6a0ed9a8ab7df8.jpg' }, { id: 'c2', name: 'Jake', url: 'https://i.pinimg.com/736x/09/cb/93/09cb935d20ccac3df1d95df305e3ff75.jpg' }, { id: 'c3', name: 'Aiden', url: 'https://i.pinimg.com/736x/5a/d2/c3/5ad2c35deb3dccf1b841c7ef0b90d20d.jpg' }, { id: 'c4', name: 'James', url: 'https://i.pinimg.com/736x/34/ff/11/34ff1148ca010cd4707d04a36671c5b0.jpg' }, { id: 'c5', name: 'Alec', url: 'https://i.pinimg.com/736x/7b/60/f7/7b60f7771dee70c36cd5f112cbbe5c72.jpg' }, { id: 'c6', name: 'Yul', url: 'https://i.pinimg.com/736x/a5/30/4d/a5304da542508a1b573db7e2dd8faed0.jpg' }, { id: 'c7', name: 'Ted', url: 'https://i.pinimg.com/736x/5c/f9/45/5cf945a3ea7f6799a3f09ee12f6a8b52.jpg' }, { id: 'c8', name: 'Spencer', url: 'https://i.pinimg.com/736x/1a/a6/94/1aa69432bc0438f9a30f595ff4693afa.jpg' }, { id: 'c9', name: 'Tristan', url: 'https://i.pinimg.com/736x/79/af/6a/79af6a0030b12fc9c98711126e0c967b.jpg' }, { id: 'c10', name: 'Sam', url: 'https://i.pinimg.com/736x/e5/6c/81/e56c81223973fb5eca0553aa8e94d322.jpg' }, { id: 'c11', name: 'Finn', url: 'https://i.pinimg.com/736x/b0/4f/d2/b04fd2a83f8d6a86c363ef8c2cedd1b8.jpg' }, { id: 'c12', name: 'Benji', url: 'https://i.pinimg.com/736x/d0/c2/aa/d0c2aa78daf761a02dfcc6d431153b1b.jpg' }, { id: 'c13', name: 'Connor', url: 'https://i.pinimg.com/736x/b9/14/1b/b9141b224920baf23e6e18a28fec281e.jpg' }, { id: 'c14', name: 'Ellie', url: 'https://i.pinimg.com/736x/fc/7f/74/fc7f741c4f8d55ecbef60cfb1d9ae41c.jpg' }, { id: 'c15', name: 'Gabby', url: 'https://i.pinimg.com/736x/a9/02/f6/a902f64bb2fad9ea7c0ef3fb8378eefb.jpg' }, { id: 'c16', name: 'Miriam', url: 'https://i.pinimg.com/736x/20/32/bf/2032bf76dbdf63b46ae9700a0f110e96.jpg' }, { id: 'c17', name: 'Fiore', url: 'https://i.pinimg.com/736x/97/ed/43/97ed439990f0819b9441ea5503d36bf9.jpg' }, { id: 'c18', name: 'Ashley', url: 'https://i.pinimg.com/736x/f4/12/54/f41254f60d4c222cf59e1abbb4b0ae99.jpg' }, { id: 'c19', name: 'Tess', url: 'https://i.pinimg.com/736x/b4/0c/3a/b40c3ac96de25749753dee44ecb90196.jpg' }, { id: 'c20', name: 'Rosa Maria', url: 'https://i.pinimg.com/736x/43/26/f6/4326f60c5e78b7f88d54fdb7baa60881.jpg' }, { id: 'c21', name: 'Ally', url: 'https://i.pinimg.com/736x/ec/24/83/ec24830448fe0a21b25a7cf024e97298.jpg' }, { id: 'c22', name: 'Riya', url: 'https://i.pinimg.com/736x/a7/5c/06/a75c06e65abb45f19c2edabfedb93646.jpg' }, { id: 'c23', name: 'Anastasia', url: 'https://i.pinimg.com/736x/0d/7f/27/0d7f27b981d5924dea8f94d0c07aa583.jpg' }, { id: 'c24', name: 'Isabelle', url: 'https://i.pinimg.com/736x/5e/1a/f6/5e1af69ac6196b02e015133b3de84fd3.jpg' }, { id: 'c25', name: 'Ara', url: 'https://i.pinimg.com/736x/82/a4/d1/82a4d1b5a6a655d51588fa862b55b907.jpg' }, { id: 'c26', name: 'Dunia', url: 'https://i.pinimg.com/736x/14/80/4c/14804cea0cddd20025cc9ecc6bfaf3dc.jpg' }, { id: 'c27', name: 'Maggy', url: 'https://i.pinimg.com/736x/40/83/56/408356d6134bbf2c44d38884e7923d12.jpg' }, { id: 'c28', name: 'Robin', url: 'https://i.pinimg.com/736x/3f/110c/3f110cad03ab3735e538c20ff238697d.jpg' }, { id: 'c29', name: 'Superboy', url: 'https://i.pinimg.com/736x/5d/44/90/5d44907fb73b58a4a91134a9f25c0b2d.jpg' }, { id: 'c30', name: 'Zuko', url: 'https://i.pinimg.com/736x/86/b6/f3/86b6f3d6f859ea16d4e0d3d55e8bf3e4.jpg' }, { id: 'c31', name: 'Wario', url: 'https://i.pinimg.com/736x/07/72/16/07721681614a459938a7f85ec450f957.jpg' }, { id: 'c32', name: 'Marceline', url: 'https://i.pinimg.com/736x/b1/d9/be/b1d9bef151f48cc0585d578e31b79cce.jpg' }, { id: 'c33', name: 'Lapis', url: 'https://i.pinimg.com/1200x/09/fb/12/09fb12467957da96913fc8f75e6f6356.jpg' }, { id: 'c34', name: 'Mandy', url: 'https://i.pinimg.com/736x/70/49/ec/7049ec241db0be8cb0a9642d2b3351cd.jpg' }, { id: 'c35', name: 'Wanda', url: 'https://i.pinimg.com/736x/76/63/2c/76632cdd5765893ba8fbe9de12485dff.jpg' }, { id: 'c36', name: 'Gumball', url: 'https://i.pinimg.com/736x/af/61/0f/af610f55e819f4bd3f37e5001a2b19ee.jpg' }, { id: 'c37', name: 'Darwin', url: 'https://i.pinimg.com/1200x/5a/cf/9c/5acf9c886678411963046b04051e610e.jpg' }, { id: 'c38', name: 'Anais', url: 'https://i.pinimg.com/736x/68/6f/3c/686f3c8f998bf2d90e5e4c294e007788.jpg' }, { id: 'c39', name: 'Nicole', url: 'https://i.pinimg.com/736x/95/88/32/958832447418773426ae7f9bd2fdf38b.jpg' }, { id: 'c40', name: 'Homer', url: 'https://i.pinimg.com/736x/f4/db/88/f4db8845d2dd534b3ff4a259edd2dce8.jpg' }, { id: 'c41', name: 'Lisa', url: 'https://i.pinimg.com/736x/81/68/de/8168de5a140ed669abfe5e2e4771b1b6.jpg' }, { id: 'c42', name: 'Bart', url: 'https://i.pinimg.com/1200x/03/11/09/031109591c66397c76e7489d42f3127d.jpg' }, { id: 'c43', name: 'Marge', url: 'https://i.pinimg.com/736x/77/6d/41/776d41748c4c9ae5940d8a9b10db881a.jpg' }, { id: 'c44', name: 'Stewie', url: 'https://i.pinimg.com/1200x/e2/41/eb/e241eb984821f9a67e6b61dbe68d3f5a.jpg' }, { id: 'c45', name: 'Woody', url: 'https://i.pinimg.com/736x/c6/cc/ca/c6ccca2d5a37919657b6eae0ccaba8fe.jpg' }, { id: 'c46', name: 'Buzz', url: 'https://i.pinimg.com/736x/30/c9/e0/30c9e0a90ae1e73676b7b210b74ae7a1.jpg' }, { id: 'c47', name: 'Shaggy', url: 'https://i.pinimg.com/736x/73/18/0e/73180e9d1b68bee40fa289746f8c06de.jpg' }, { id: 'c48', name: 'Doraemon', url: 'https://i.pinimg.com/736x/ef/43/fc/ef43fc1923e2904d1007b3b8b7a2e509.jpg' }, { id: 'c49', name: 'Aang', url: 'https://i.pinimg.com/736x/21/c6/02/21c60273e7409b871140d5cee2cace5b.jpg' }, { id: 'c50', name: 'Phineas', url: 'https://i.pinimg.com/736x/01/f8/d9/01f8d9e5651859eab697441a4e7d69c7.jpg' }, { id: 'c51', name: 'Dexter', url: 'https://i.pinimg.com/736x/aa/be/e8/aabee842ff1b687f75b531f7aff4a0c7.jpg' }, { id: 'c52', name: 'Jimmy', url: 'https://i.pinimg.com/736x/5e/5c/4b/5e5c4bd3018846ade0b0e5d989242b30.jpg' }, { id: 'c53', name: 'Yang', url: 'https://i.pinimg.com/736x/67/19/2c/67192c45308be09379c7841bf866a480.jpg' }, { id: 'c54', name: 'Yin', url: 'https://i.pinimg.com/736x/6b/a7/e1/6ba7e1445bcb8114acd249cba888672d.jpg' }, { id: 'c55', name: 'Spongebob', url: 'https://i.pinimg.com/736x/08/9d/56/089d562f45d59b2f7e37e643a5ebf927.jpg' }, { id: 'c56', name: 'Patrick', url: 'https://i.pinimg.com/736x/64/a3/f7/64a3f72a484c92329ba86e33263f2478.jpg' }, { id: 'c57', name: 'Sandy', url: 'https://i.pinimg.com/1200x/11/5b/0b/115b0b5b56f96879c6d0129a9f024373.jpg' }, { id: 'c58', name: 'Mr Krab', url: 'https://i.pinimg.com/736x/57/5f/6e/575f6e42df4f8a6af5f4e4eacc6c784b.jpg' }, { id: 'c59', name: 'Jake (Adv)', url: 'https://i.pinimg.com/736x/86/88/ca/8688ca028ab5ef10165f81f4323719e6.jpg' }, { id: 'c60', name: 'Leone', url: 'https://i.pinimg.com/736x/d1/f8/c5/d1f8c5a9ebd076378e70a04d3ea964c1.jpg' }, { id: 'c61', name: 'Scooby-doo', url: 'https://i.pinimg.com/736x/a4/99/05/a49905a3baa1eef7c233cf021e28ee58.jpg' }, { id: 'c62', name: 'Mordecai', url: 'https://i.pinimg.com/736x/4f/2e/04/4f2e04cace599c4433a84b490d12c2a4.jpg' }, { id: 'c63', name: 'Rigby', url: 'https://i.pinimg.com/736x/dd/7d/18/dd7d18fad1de3125ac14554e42f4d55f.jpg' }, { id: 'c64', name: 'Suicune', url: 'https://i.pinimg.com/1200x/ac/46/16/ac46168c080901af74decf8b6fe3464c.jpg' }, { id: 'c65', name: 'Pikachu', url: 'https://i.pinimg.com/1200x/b9/42/36/b94236cb2fb6fd4def12d4ebb744fc8f.jpg' }, { id: 'c66', name: 'Zenitsu', url: 'https://i.pinimg.com/736x/bb/23/08/bb230890228c2ffdff474019faf8c4dd.jpg' }, { id: 'c67', name: 'Sonic', url: 'https://i.pinimg.com/736x/00/c1/6a/00c16a1e431630f5f09ef2f81a50a399.jpg' }, { id: 'c68', name: 'Ben 10', url: 'https://i.pinimg.com/736x/be/90/52/be9052475920b10fc6261b3aae2487a7.jpg' }, { id: 'c69', name: 'Raven', url: 'https://i.pinimg.com/736x/fc/e3/30/fce330b50ce9cbf53287e441be15d597.jpg' }, { id: 'c70', name: 'Johnny Bravo', url: 'https://i.pinimg.com/736x/fe/40/3f/fe403f42663b80a6e01d96ef8cbe7a76.jpg' }, { id: 'c71', name: 'Elsa', url: 'https://i.pinimg.com/736x/d8/19/10/d819101157f153a19e84aa5ee0a72b9f.jpg' }, { id: 'c72', name: 'Ade', url: 'https://i.pinimg.com/736x/e7/29/0c/e7290c161c9517ba4038274d1aa8a6cf.jpg' }, { id: 'g5', name: 'Sig.ra Robinson', url: 'https://i.pinimg.com/736x/ac/31/60/ac3160d1a5a50d7e95147b228e76f75c.jpg' }, { id: 'g6', name: 'Barbara', url: 'https://i.pinimg.com/736x/08/38/28/0838283d8d82e79706028350d500bd7a.jpg' }, { id: 'g7', name: 'Richard', url: 'https://i.pinimg.com/736x/8d/81/af/8d81af8b199107f03be8495b16a40f45.jpg' }, { id: 'g8', name: 'Sarah', url: 'https://i.pinimg.com/1200x/aa/15/fd/aa15fd393f79395a0b942f55c8038daf.jpg' }, { id: 'g9', name: 'Tobias', url: 'https://i.pinimg.com/736x/c0/3c/a4/c03ca400c08ef9fd7fdd8036a069e11b.jpg' }, { id: 'g10', name: 'Penny (G)', url: 'https://i.pinimg.com/736x/5a/e2/56/5ae256da00c76f469883e15c296c6fdb.jpg' }, { id: 'g11', name: 'Nonna Jojo', url: 'https://i.pinimg.com/736x/8d/c0/9a/8dc09a77959594c1eaa7b8a580d7b684.jpg' }, { id: 'g12', name: 'Sig.ra Scimmia', url: 'https://i.pinimg.com/1200x/90/ef/9b/90ef9b7ce6b5ba9fe6cfc1c698e2d398.jpg' }, { id: 's5', name: 'Maggie', url: 'https://i.pinimg.com/736x/12/f7/17/12f7172ecf515a362b967146399c883b.jpg' }, { id: 'sb5', name: 'Squiddi', url: 'https://i.pinimg.com/736x/f1/98/f3/f198f31f5a1d4f4e42c52a3026ca4137.jpg' }, { id: 'sb6', name: 'Plankton', url: 'https://i.pinimg.com/736x/af/f1/8b/aff18ba41f798ebe95ae1809410cbec9.jpg' }, { id: 'sb7', name: 'Karen', url: 'https://i.pinimg.com/1200x/38/5e/a1/385ea10631779320f61ab3f81e7124e9.jpg' }, { id: 'sb8', name: 'Men Rey', url: 'https://i.pinimg.com/1200x/97/16/1f/97161f40d43175c69762eac74173978c.jpg' }, { id: 'pp1', name: 'Molli', url: 'https://i.pinimg.com/1200x/14/12/b6/1412b6e774e16d5fb3ae0ac58c6c17b4.jpg' }, { id: 'pp2', name: 'Dolli', url: 'https://i.pinimg.com/1200x/30/7c/ae/307cae771093aff04d01adc1c1b467c0.jpg' }, { id: 'pp3', name: 'Lolli', url: 'https://i.pinimg.com/1200x/72/80/df/7280df80dcb57cf22d5e1bcac2d7e179.jpg' }, { id: 'pp4', name: 'Mojo Jojo', url: 'https://i.pinimg.com/736x/dc/69/7c/dc697c889f2fe0341afe6e30b2a4a76f.jpg' }, { id: 'fop1', name: 'Timmy', url: 'https://i.pinimg.com/1200x/d4/63/5d/d4635d14bb9b3759f41138ecd2eb1957.jpg' }, { id: 'fop2', name: 'Cosmo', url: 'https://i.pinimg.com/736x/47/22/99/472299b4c669c052c662df1730403d83.jpg' }, { id: 'fop4', name: 'Vicky', url: 'https://i.pinimg.com/736x/60/c4/17/60c4178a696ba9ce13dd9cc6c93c6e67.jpg' }, { id: 'fop5', name: 'Poof', url: 'https://i.pinimg.com/736x/30/12/4f/30124fb9a8972916ed4e00f955b1fff1.jpg' }, { id: 'fop6', name: 'Pery', url: 'https://i.pinimg.com/736x/de/55/68/de5568d079e016f6dbebeb62a9002ae2.jpg' }, { id: 'fop7', name: 'Jorgen', url: 'https://i.pinimg.com/736x/dd/2f/53/dd2f53bc40b9918026bd5fa49f4cdf4d.jpg' }, { id: 'fop8', name: 'Tootie', url: 'https://i.pinimg.com/736x/4b/d8/68/4bd868be085f1e8d01d2d8f8629f94d0.jpg' }, { id: 'prin1', name: 'Rosalinda', url: 'https://i.pinimg.com/736x/da/87/05/da87056e17f0b24989898b059a1b0560.jpg' }, { id: 'prin2', name: 'Peach', url: 'https://i.pinimg.com/736x/98/65/39/986539a9ccd1408d51eb061df724377f.jpg' }, { id: 'prin4', name: 'Biancaneve', url: 'https://i.pinimg.com/1200x/c0/c9/37/c0c9370bb94279706e63c9a3b9b8bc91.jpg' }, { id: 'prin5', name: 'Vanellope', url: 'https://i.pinimg.com/1200x/99/e6/d4/99e6d42b2285d52ce58b348517c21059.jpg' }, { id: 'prin6', name: 'Daisy', url: 'https://i.pinimg.com/736x/b5/b4/4f/b5b44fc92e50bcd1805d1e7ea2d1e579.jpg' }, { id: 'prin7', name: 'Zelda', url: 'https://i.pinimg.com/736x/ee/5c/20/ee5c2037b8606f710537ff9742e1b1e6.jpg' }, { id: 'prin8', name: 'Ariel', url: 'https://i.pinimg.com/736x/ef/03/2d/ef032d3b61e1e51c087073c73a3b9437.jpg' }, { id: 'prin9', name: 'Aurora', url: 'https://i.pinimg.com/736x/90/f6/26/90f6268af52d1de000bab99e87239c92.jpg' }, { id: 'prin10', name: 'Cenerentola', url: 'https://i.pinimg.com/736x/29/f9/4f/29f94fc06c30982e195876dd294c5a14.jpg' }, { id: 'prin11', name: 'Mulan', url: 'https://i.pinimg.com/736x/57/a7/49/57a749303b9c746585278a30b4c57926.jpg' }, { id: 'prin12', name: 'Vaiana', url: 'https://i.pinimg.com/736x/10/cf/5c/10cf5ca6000b14120dd2bb616a957d1c.jpg' }, { id: 'ad1', name: 'Stan', url: 'https://i.pinimg.com/736x/10/00/32/100032f9cfa72f9934ec6ef9530014c4.jpg' }, { id: 'ad2', name: 'Francine', url: 'https://i.pinimg.com/736x/95/f1/5d/95f15df1ead09d7f486f597670339b99.jpg' }, { id: 'ad3', name: 'Hayley', url: 'https://i.pinimg.com/736x/ff/0a/68/ff0a68de85d1bd98e29be7c05860b437.jpg' }, { id: 'ad4', name: 'Roger', url: 'https://i.pinimg.com/1200x/26/68/1a/26681ade5ccae3524acf2a203e19b6ac.jpg' }, { id: 'ad5', name: 'Steve', url: 'https://i.pinimg.com/1200x/ad/b3/46/adb3465ea7efcf62537e95496d56a443.jpg' }, { id: 'ad6', name: 'Klaus', url: 'https://i.pinimg.com/1200x/e0/53/c9/e053c9dc6d78aee16290f21b89a44ed4.jpg' }, { id: 'ad7', name: 'Bullock', url: 'https://i.pinimg.com/736x/cc/1e/5f/cc1e5fdcca1e0b160b18b3abca53fde5.jpg' }, { id: 'ad8', name: 'Snot', url: 'https://i.pinimg.com/736x/d8/47/8a/d8478a7b0dfb0afea7cf006b91d8b0fd.jpg' }, { id: 'ad9', name: 'Jeff', url: 'https://i.pinimg.com/1200x/af/84/d9/af84d95c29dccb20b082ebc097074a1e.jpg' }, { id: 'sm1', name: 'Mario', url: 'https://i.pinimg.com/736x/be/2d/98/be2d98feb1899ffa3d713423b50cbb98.jpg' }, { id: 'sm2', name: 'Luigi', url: 'https://i.pinimg.com/736x/ed/f2/f6/edf2f6063d11ab84570572a42beba223.jpg' }, { id: 'sm4', name: 'Waluigi', url: 'https://i.pinimg.com/736x/68/2b/61/682b611cb8b1b9eca045cc801e5ed25f.jpg' }, { id: 'sm5', name: 'Yoshi', url: 'https://i.pinimg.com/736x/f3/05/7f/f3057f14de68b0afe682ffe93dcc479b.jpg' }, { id: 'sm6', name: 'Toad', url: 'https://i.pinimg.com/1200x/41/8a/34/418a34ae6c228f29327dcd3251cf2229.jpg' }, { id: 'sm7', name: 'Bowser', url: 'https://i.pinimg.com/1200x/cf/3f/ec/cf3fec1f6b9334e0255065f150fa97a9.jpg' }, { id: 'sm8', name: 'Bowser Jr', url: 'https://i.pinimg.com/736x/54/25/55/5425559e87d3bfc08a11ff695ef6d77f.jpg' }, { id: 'sm9', name: 'Goomba', url: 'https://i.pinimg.com/736x/de/d4/cc/ded4ccf551346be050aa1822dfc1f890.jpg' }, { id: 'sm10', name: 'Koopa', url: 'https://i.pinimg.com/1200x/af/85/99/af8599078c4445dcb5c20174487f93b8.jpg' }, { id: 'sm11', name: 'Boo', url: 'https://i.pinimg.com/1200x/21/af/4b/21af4b475a138ce98c86357947517503.jpg' }, { id: 'sm12', name: 'Toadette', url: 'https://i.pinimg.com/1200x/7a/c8/eb/7ac8eb360adcd8fcca374c1009efd62e.jpg' }, { id: 'ig1', name: 'Peter', url: 'https://i.pinimg.com/736x/9e/40/74/9e4074bbe7890cd245b51b9ff5c0e33c.jpg' }, { id: 'ig2', name: 'Lois', url: 'https://i.pinimg.com/736x/85/25/4f/85254f2fdd3cdd2ae65fb9c13dd5c6c7.jpg' }, { id: 'ig4', name: 'Meg', url: 'https://i.pinimg.com/1200x/fc/08/05/fc080502466c0c9a0d48433022fe507d.jpg' }, { id: 'ig5', name: 'Quagmire', url: 'https://i.pinimg.com/736x/9c/ab/ba/9cabba30d1f8cfbc11c8c9e7d1c0566f.jpg' }, { id: 'ig6', name: 'Herbert', url: 'https://i.pinimg.com/736x/11/c8/68/11c868f1f447da5bc8f7978b95d37f5f.jpg' }, { id: 'zb1', name: 'Zatch', url: 'https://i.pinimg.com/736x/44/39/f7/4439f70d46bb61615933de324b962816.jpg' }, { id: 'zb2', name: 'Ponygon', url: 'https://i.pinimg.com/736x/53/e4/fb/53e4fb1c1f8964ca949c4e72663edd8f.jpg' }, { id: 'zb3', name: 'Brago', url: 'https://i.pinimg.com/736x/96/af/1d/96af1dc4f9cbedbdceea7d00d3fad65b.jpg' }, { id: 'zb4', name: 'Tio', url: 'https://i.pinimg.com/736x/ea/f3/30/eaf3305c1cb5b8d7475da20687b0ec40.jpg' }, { id: 'zb5', name: 'Penny (ZB)', url: 'https://i.pinimg.com/736x/f5/c2/17/f5c21738d5b922e6108b7b72bc33a25b.jpg' }, { id: 'zb6', name: 'Wonrei', url: 'https://i.pinimg.com/1200x/0c/d5/41/0cd541a112da6d9ca75de060e3b5bf9a.jpg' }, { id: 'zb7', name: 'Kanchome', url: 'https://static.wikia.nocookie.net/zatch/images/f/fd/Kanchome.png' }, { id: 'zb8', name: 'Victoream', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvWxm67XyXisgV7DSjhnUVONiHeFWTEEChNQ&s' }, { id: 'zb9', name: 'Leila', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKVCiW-1puABaN1B5CCRyisatsTjCP6WsHDA&s' }, { id: 'zb10', name: 'Zophise', url: 'https://lineup.toei-anim.co.jp/upload/save_image/episode/987/story_img_1.jpg' }, { id: 'zb11', name: 'Kiyomaro', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjuFsx79bkJB-I0pjE68dl-ZHAqRzgUJK5xA&s' }, { id: 'zb12', name: 'Folgore', url: 'https://data.onnada.com/character/201906/2108816494_d7e12ee0_3B423B37.png' },
    { id: "sp01", name: "Zatch Bell", url: "https://static.wikia.nocookie.net/deathbattlefanon/images/0/0b/Zatch-bell-png.png/revision/latest?cb=20190318223724", avatarUrl: "https://i.pinimg.com/1200x/c2/78/e7/c278e7fd69784b5d8fe3ede225509185.jpg", universe: "Zatch Bell", source: "Star Party", icon: "⚡" },
    { id: "sp02", name: "Gwen", url: "https://static.wikia.nocookie.net/totaldramaisland/images/6/62/GwenDR.png/revision/latest/thumbnail/width/360/height/360?cb=20210728000244", avatarUrl: "https://i.pinimg.com/1200x/b7/0b/27/b70b27df369e02f59d3c26f2c437c5eb.jpg", universe: "Total Drama", source: "Star Party", icon: "🌙" },
    { id: "sp03", name: "Ren", url: "https://static.wikia.nocookie.net/disventure-camp/images/3/36/DC5_Ren_%28Alternate%29.png/revision/latest/scale-to-width/360?cb=20260512160032", avatarUrl: "https://i.pinimg.com/736x/da/c4/27/dac4276dbb1e5781454b5d6880906890.jpg", universe: "Disventure Camp", source: "Star Party", icon: "🎨" },
    { id: "sp04", name: "Robot Boy", url: "https://static.wikia.nocookie.net/robotboy/images/f/fd/Robotboy.png/revision/latest?cb=20190606191209", avatarUrl: "https://i.pinimg.com/736x/ab/29/c4/ab29c4554965eff5c86c0e66ea78b956.jpg", universe: "Robotboy", source: "Star Party", icon: "🤖" },
    { id: "sp05", name: "Peridot", url: "https://static.tvtropes.org/pmwiki/pub/images/peridot_no_limb_enhancers.png", avatarUrl: "https://i.pinimg.com/736x/ea/23/cb/ea23cb421a43fd6e94ab57c43839c177.jpg", universe: "Steven Universe", source: "Star Party", icon: "💚" },
    { id: "sp06", name: "Sheldon", url: "https://static.tvtropes.org/pmwiki/pub/images/tumblr_inline_nmi862xtpz1qj7p6f_500_2.png", avatarUrl: "https://i.pinimg.com/736x/c7/a5/2c/c7a52c2244bd6af7b28a9acc1934b7db.jpg", universe: "The Big Bang Theory", source: "Star Party", icon: "🧠" },
    { id: "sp07", name: "Ganyu", url: "https://upload-os-bbs.hoyolab.com/upload/2025/05/23/437332358/1d6b20e6f0c6de81ee617c9657187e87_5752831982449357916.png", avatarUrl: "https://i.pinimg.com/736x/cb/7d/85/cb7d8535655a6d076ab673f38a7b6c4a.jpg", universe: "Genshin Impact", source: "Star Party", icon: "❄️" },
    { id: "sp08", name: "Terra", url: "https://static.wikia.nocookie.net/teen-titans-go/images/c/c6/TerraWikiPOSE.png/revision/latest?cb=20190806234545", avatarUrl: "https://i.pinimg.com/736x/7a/36/e2/7a36e2f7bc1853d490045a7a66fee40f.jpg", universe: "Teen Titans", source: "Star Party", icon: "🪨" },
    { id: "sp09", name: "Piplup", url: "https://assets.pokeos.com/pokemon/home/render/393.png", avatarUrl: "https://i.pinimg.com/736x/a6/21/0b/a6210b5992906d69a3544f1f57106465.jpg", universe: "Pokémon", source: "Star Party", icon: "🐧" },
    { id: "sp10", name: "Ladybug", url: "https://gallery.yopriceville.com/downloadfullsize/send/21612", avatarUrl: "https://i.pinimg.com/736x/5d/38/83/5d3883a4edb474b9825343e9bb2d7013.jpg", universe: "Miraculous", source: "Star Party", icon: "🐞" },
    { id: "sp11", name: "Shadow", url: "https://static.wikia.nocookie.net/sonic/images/7/71/S3_movie_art_Shadow_01.png/revision/latest?cb=20241221180142", avatarUrl: "https://i.pinimg.com/736x/3f/3b/ce/3f3bced5dbff16529889d89f2610ae86.jpg", universe: "Sonic", source: "Star Party", icon: "🦔" },
    { id: "sp12", name: "Perry", url: "https://upload.wikimedia.org/wikipedia/en/d/dc/Perry_the_Platypus.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", avatarUrl: "https://i.pinimg.com/736x/f5/c4/89/f5c489f9477fb6684b1be9064db75716.jpg", universe: "Phineas and Ferb", source: "Star Party", icon: "🦆" },
    { id: "sp13", name: "Jake il cane", url: "https://static.wikia.nocookie.net/adventuretimewithfinnandjake/images/3/3b/Jakesalad.png/revision/latest/scale-to-width-down/1200?cb=20240905203644", avatarUrl: "https://i.pinimg.com/736x/00/07/e5/0007e54a9a0d180850ed97718df1e432.jpg", universe: "Adventure Time", source: "Star Party", icon: "🐶" },
    { id: "sp14", name: "Steven Universe", url: "https://static.wikia.nocookie.net/my-little-universe/images/a/aa/Steven_Universe_%28S9%29.png/revision/latest?cb=20191212111335", avatarUrl: "https://i.pinimg.com/736x/70/98/cf/7098cf34406ae96dde6c8cf11211ff68.jpg", universe: "Steven Universe", source: "Star Party", icon: "⭐" }
];

        const teamsData = [
            { id: 0, name: 'Team Rosso', color: 'bg-red-600', border: 'border-red-500', emoji: '🔴', text: 'text-white' },
            { id: 1, name: 'Team Blu', color: 'bg-blue-600', border: 'border-blue-500', emoji: '🔵', text: 'text-white' },
            { id: 2, name: 'Team Verde', color: 'bg-green-600', border: 'border-green-500', emoji: '🟢', text: 'text-white' },
            { id: 3, name: 'Team Giallo', color: 'bg-yellow-500', border: 'border-yellow-400', emoji: '🟡', text: 'text-black' },
            { id: 4, name: 'Team Viola', color: 'bg-purple-600', border: 'border-purple-500', emoji: '🟣', text: 'text-white' },
            { id: 5, name: 'Team Arancio', color: 'bg-orange-500', border: 'border-orange-400', emoji: '🟠', text: 'text-white' },
            { id: 6, name: 'Team Azzurro', color: 'bg-cyan-500', border: 'border-cyan-400', emoji: '🩵', text: 'text-black' },
            { id: 7, name: 'Team Rosa', color: 'bg-pink-500', border: 'border-pink-400', emoji: '🩷', text: 'text-white' }
        ];

        const pointSystems = {
            8: [10, 8, 6, 5, 4, 3, 2, 1],
            12: [15, 12, 10, 8, 7, 6, 5, 4, 3, 2, 1, 0],
            24: [26, 24, 22, 20, 16, 14, 13, 12, 11, 10, 9, 8, 7, 7, 6, 6, 5, 5, 4, 4, 3, 2, 1, 0]
        };
        
        // Genera punti per 48 (50, 48, 47, ... scendendo di 1)
        const pts48 = [50, 48];
        for(let i=47; i>47-46; i--) pts48.push(i);
        pointSystems[48] = pts48;

        
const GP_CUPS = [
  {
    "id": "mushroom",
    "name": "Coppa Fungo",
    "emoji": "🍄",
    "description": "Circuiti verdi, salti e curve classiche.",
    "color": "#77d68a",
    "tracks": [
      {
        "name": "Prateria dei Toad",
        "emoji": "🌱",
        "description": "Prati aperti e curve morbide.",
        "background": "linear-gradient(120deg,#1d684d,#6cae65)"
      },
      {
        "name": "Circuito delle Colline",
        "emoji": "⛰️",
        "description": "Saliscendi e tornanti veloci.",
        "background": "linear-gradient(120deg,#315b72,#7eb6a1)"
      },
      {
        "name": "Pista del Mulino",
        "emoji": "🌾",
        "description": "Campi dorati e passaggi stretti.",
        "background": "linear-gradient(120deg,#8a6b37,#d3b86e)"
      },
      {
        "name": "Gola dei Funghi",
        "emoji": "🍄",
        "description": "Funghi giganti e curve sopraelevate.",
        "background": "linear-gradient(120deg,#603d75,#b96d91)"
      }
    ]
  },
  {
    "id": "shell",
    "name": "Coppa Guscio",
    "emoji": "🐚",
    "description": "Percorsi tecnici, deserti e coste.",
    "color": "#77c8ed",
    "tracks": [
      {
        "name": "Deserto delle Dune",
        "emoji": "🏜️",
        "description": "Sabbia rovente e curve ampie.",
        "background": "linear-gradient(120deg,#9a5d31,#e4bd72)"
      },
      {
        "name": "Baia delle Conchiglie",
        "emoji": "🐚",
        "description": "Un circuito costiero tra pontili e scogli.",
        "background": "linear-gradient(120deg,#176c91,#62c6ca)"
      },
      {
        "name": "Miniere di Cristallo",
        "emoji": "💎",
        "description": "Gallerie luminose e passaggi stretti.",
        "background": "linear-gradient(120deg,#344d9d,#69c2df)"
      },
      {
        "name": "Canyon Rosso",
        "emoji": "🌋",
        "description": "Rocce, ponti sospesi e salti lunghi.",
        "background": "linear-gradient(120deg,#6a283b,#d7784d)"
      }
    ]
  },
  {
    "id": "flower",
    "name": "Coppa Fiore",
    "emoji": "🌼",
    "description": "Giardini, cascate e paesaggi tropicali.",
    "color": "#f6a1c8",
    "tracks": [
      {
        "name": "Giardino di Peach",
        "emoji": "🌷",
        "description": "Ai­uole, fontane e curve fiorite.",
        "background": "linear-gradient(120deg,#804c82,#e6a3bd)"
      },
      {
        "name": "Cascate Smeraldo",
        "emoji": "💦",
        "description": "Ponti d'acqua e salti tra le cascate.",
        "background": "linear-gradient(120deg,#147a75,#78d4b0)"
      },
      {
        "name": "Porto delle Stelle",
        "emoji": "⚓",
        "description": "Banchine, gru e scorci sul mare.",
        "background": "linear-gradient(120deg,#254a73,#78a6c9)"
      },
      {
        "name": "Foresta Luminosa",
        "emoji": "🌳",
        "description": "Sentieri nel bosco e luci fatate.",
        "background": "linear-gradient(120deg,#18513d,#86b86a)"
      }
    ]
  },
  {
    "id": "star",
    "name": "Coppa Stella",
    "emoji": "⭐",
    "description": "Le sfide più spettacolari e impegnative.",
    "color": "#e5c46f",
    "tracks": [
      {
        "name": "Città Neon",
        "emoji": "🌃",
        "description": "Strade notturne e insegne luminose.",
        "background": "linear-gradient(120deg,#28316f,#a34ca2)"
      },
      {
        "name": "Monte Tempesta",
        "emoji": "⛈️",
        "description": "Vento forte e tornanti in quota.",
        "background": "linear-gradient(120deg,#34445f,#9aa9bd)"
      },
      {
        "name": "Castello di Bowser",
        "emoji": "🏰",
        "description": "Lava, ponti e curve insidiose.",
        "background": "linear-gradient(120deg,#5a2033,#bd573d)"
      },
      {
        "name": "Via Lattea",
        "emoji": "🌌",
        "description": "Una corsa notturna tra stelle e arcobaleni.",
        "background": "linear-gradient(120deg,#191d55,#7d5bb0)"
      }
    ]
  }
];
const GP_TRACK_EVENTS = [
  {
    "id": "slipstream",
    "name": "Scia Turbo",
    "description": "Il primo classificato riceve +2 punti.",
    "type": "leader",
    "delta": 2
  },
  {
    "id": "blue-shell",
    "name": "Guscio Blu",
    "description": "Il primo perde 2 punti e il secondo ne guadagna 2.",
    "type": "blueShell",
    "delta": 2
  },
  {
    "id": "mushroom-boost",
    "name": "Fungo Scatto",
    "description": "Il secondo classificato riceve +2 punti.",
    "type": "second",
    "delta": 2
  },
  {
    "id": "last-lap",
    "name": "Ultimo Sprint",
    "description": "L'ultimo classificato riceve +3 punti bonus.",
    "type": "last",
    "delta": 3
  },
  {
    "id": "double-draft",
    "name": "Doppia Scia",
    "description": "I primi due classificati ricevono +1 punto.",
    "type": "topTwo",
    "delta": 1
  },
  {
    "id": "item-box",
    "name": "Cassa Oggetti",
    "description": "Un corridore casuale trova un bonus da +2 punti.",
    "type": "random",
    "delta": 2
  }
];
