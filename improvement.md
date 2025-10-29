我提出一下几点该进建议

- 用户可以自定义类别，刚开始应该是没有类别
- 语言切换不流畅，用户需要点击category里面的按钮才能修改显示
- 画面显示中的节点是可以移动的
- 用户可以删除词汇
- 添加词汇不光有单词，还要让用户定义父节点，根节点为category的名称
- 如果用户添加了相同的单词，那么覆盖原单词，如果父节点不一样的话增加父节点，不改变父节点
- 用户可以用鼠标移动思维导图的画面
- 让代码更模块化，运用设计范式 SOLID principle

v2 建议
- 修复运行时的error
'''
10:01:12 PM [vite] http proxy error at /api/words?category=nouns:
Error: connect ECONNREFUSED 127.0.0.1:8000
'''
- 叶子节点显示的的时候会自然移动，像叶子一样，点住的话会固定，根节点则不移动 ,(可以搜寻现有的特效来实现)
- 每一个category 的 wordmap自动显示根节点信息 即： cateory name
- 不要显示"no word to display” 这个标语
- 如果用鼠标移动画面之后找不到了wordmap,键入blank space就会自动将根节点显示在中间，并且提示用户这样做
- 搜索功能能否更智能一点，键入的时候会提示类似的
- 有 add word, 那么再添加delete word



