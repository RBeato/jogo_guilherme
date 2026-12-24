# Futebol 26 — vai buscar aos dados oficiais da EA (ratings do FC 26) os PlayStyles de cada jogador do jogo
#
# Uso:  python3 ferramentas/playstyles_ea.py <pasta com as páginas p*.json> <nossos.json>
#   As páginas vêm de https://drop-api.ea.com/rating/ea-sports-fc?locale=en&limit=100&offset=N
#   nossos.json = { jogadores: [{nome, equipa, ovr}], ps: { nome em inglês: nome no jogo } }
# Escreve no ecrã o bloco "const PS_FC26 = {...}" para colar no equipas.js.
import collections, glob, json, sys, unicodedata

def norm(t):
    t = ''.join(c for c in unicodedata.normalize('NFD', (t or '').lower()) if unicodedata.category(c) != 'Mn')
    return t.replace('-', ' ').replace("'", '').strip()

ea = []
for f in glob.glob(sys.argv[1] + '/p[0-9]*.json'):
    ea += json.load(open(f))['items']
ea = [x for x in ea if x['gender']['id'] == 0]
N = json.load(open(sys.argv[2]))
por_id = {x['id']: x for x in ea}
idx = collections.defaultdict(list)
for x in ea:
    nomes = {norm(x['firstName'] + ' ' + x['lastName']), norm(x['lastName'])}
    if x.get('commonName'): nomes.add(norm(x['commonName']))
    for n in nomes: idx[n].append(x)

# Jogadores com outro nome na EA (id da EA) e os que não devem ser ligados (lendas e enganos)
A_MAO = {'Vinícius Júniori': 238794, 'Gabriel Magalhãesi': None, 'Samu Aghehowai': None, 'Alisson Beckeri': 212831,
         'Gianluca Prestiannii': 269292, 'Alberto Costai': 270674, 'Victor Froholdti': 279015,
         'Lukáš Horníčeki': 258936, 'Bright Arrey-Mbii': 258315, 'Jean-Baptiste Gorbyi': 264418}
POR_NOME_EA = {'Vinícius Júniori': 'Vini Jr.', 'Gabriel Magalhãesi': 'Gabriel', 'Samu Aghehowai': 'Samu'}
SEM_LIGAR = {'Daniloi', 'Paolo Maldinii', 'Thierry Henryi'}

res = {}
dados = {}
for j in N['jogadores']:
    nome = j['nome']
    if nome in dados or nome in SEM_LIGAR: continue
    ach = None
    if nome in POR_NOME_EA:
        l = [x for x in ea if x.get('commonName') == POR_NOME_EA[nome]]
        ach = max(l, key=lambda x: x['overallRating']) if l else None
    elif A_MAO.get(nome):
        ach = por_id.get(A_MAO[nome])
    else:
        base = norm(nome)
        for c in ([base[:-1]] if base.endswith('i') else []) + [base]:
            for chave in [c, c.split(' ')[-1]]:
                l = idx.get(chave, [])
                if len(l) > 1:
                    pn = c.split(' ')[0]
                    l = [x for x in l if norm(x['firstName']).startswith(pn) or norm(x.get('commonName') or '').startswith(pn)] or (l if chave == c else [])
                if l:
                    ach = max(l, key=lambda x: x['overallRating']); break
            if ach: break
        # se a classificação for muito diferente da nossa, é provavelmente outro jogador com o mesmo apelido
        if ach and abs(ach['overallRating'] - j['ovr']) >= 5 and norm(ach['firstName'] + ' ' + ach['lastName']) != norm(nome)[:-1]:
            ach = None
    if ach and nome not in dados:
        st = {k: v['value'] for k, v in ach['stats'].items()}
        if ach['position']['shortLabel'] == 'GK':
            dados[nome] = [ach['overallRating'], st['gkReflexes']]
        else:
            dados[nome] = [ach['overallRating'], st['pac'], st['sho'], st['pas'], st['dri'], st['def'], st['phy']]
    if ach and ach['playerAbilities']:
        lista = []
        for a in ach['playerAbilities']:
            mais = a['type']['id'] == 'playStylePlus'
            en = a['label'].rstrip('+')
            if en in N['ps']: lista.append(N['ps'][en] + ('+' if mais else ''))
        lista.sort(key=lambda t: not t.endswith('+'))
        res[nome] = lista

print('// PlayStyles de cada jogador no FC 26, dos dados oficiais da EA (ea.com/games/ea-sports-fc/ratings).')
print('// Gerado por ferramentas/playstyles_ea.py. O "+" marca o PlayStyle+.')
print('const PS_FC26 = {')
for k, v in res.items():
    print(f"  {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)},")
print('};')
print()
print('// Classificação e atributos de cada jogador no FC 26 (mesma fonte):')
print('//   jogador de campo: [geral, ritmo, remate, passe, drible, defesa, físico]   guarda-redes: [geral, reflexos]')
print('const DADOS_FC26 = {')
for k, v in dados.items():
    print(f"  {json.dumps(k, ensure_ascii=False)}: {json.dumps(v)},")
print('};')
print(f'// {len(res)} jogadores com PlayStyles, {len(dados)} com classificação', file=sys.stderr)
