/*
# Fix Barajul Paltinu description: râul Doftana, not Prahova

1. Data fix
- Update the description of `barajul-paltinu` destination to correctly state it is built on the Doftana River, not the Prahova River.
- The Paltinu Dam is an arch dam on the Doftana River (a tributary of the Prahova), near Câmpina, Prahova County.

2. No schema changes, no security changes.
3. Idempotent: UPDATE is safe to re-run.
*/

UPDATE destinations
SET description = 'Barajul Paltinu este un baraj în arc construit pe râul Doftana, un afluent al râului Prahova, în apropierea orașului Câmpina. Construit între 1971 și 1972, barajul are o înălțime de 108 metri și formează lacul de acumulare Paltinu, unul dintre cele mai frumoase lacuri de munte din zona Munteniei. Zona oferă peisaje spectaculoase, cu păduri de conifere și foioase care coboară până la malul apei. Este un loc popular pentru drumeții, pescuit sportiv și picnic, fiind ușor accesibil din Ploiești și București. Drumul forestier de pe malul lacului oferă priveliști panoramice asupra apei cristaline și a pereților muntoși. În apropiere se află Mănăstirea Paltinu, construită în secolul XVII, un loc de liniște și spiritualitate printre munți.'
WHERE slug = 'barajul-paltinu';
