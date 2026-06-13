window.blogContents = window.blogContents || {};
window.blogContents[8] = `
<p>Behind every search box lies an <strong>Inverted Index</strong>. It is the fundamental data structure that makes searching billions of documents in milliseconds possible. This deep-dive takes you from raw text to binary posting lists.</p>

<h2>The Logic of Inversion</h2>
<p>Normally, a document contains many words (Forward Index). To search, we need the opposite: which documents contain <i>this</i> word? (Inverted Index). This sounds simple but at scale, it is a massive engineering challenge.</p>

<div class="formula">
    Term -> [DocID_1, DocID_12, DocID_450, ...]
</div>

<h2>Posting Lists and Compression</h2>
<p>The list of IDs for a common word like "The" can be millions of entries long. Storing these as 64-bit integers would eat all your RAM. Instead, we use <strong>Delta Encoding</strong> (storing the difference between sorted IDs) and <strong>Variable Byte</strong> or <strong>SIMD-BP128</strong> compression.</p>

<p>When searching for "Digital AND Assets", the CPU must perform a <strong>Linear Intersection</strong> of two massive lists. By using <strong>Skip Lists</strong>, we can jump over thousands of irrelevant IDs, reducing a linear O(N) problem to O(log N).</p>

<h2>Code Snippet: Postings Intersection</h2>
<pre><code class="language-cpp">// High-performance intersection
while (ptr1 &lt; list1.size() && ptr2 &lt; list2.size()) {
    if (list1[ptr1] == list2[ptr2]) {
        results.add(list1[ptr1]);
        ptr1++; ptr2++;
    } else if (list1[ptr1] &lt; list2[ptr2]) {
        ptr1 = skip(list1, ptr1, list2[ptr2]);
    } else {
        ptr2 = skip(list2, ptr2, list1[ptr1]);
    }
}</code></pre>

<h2>Scaling the Index</h2>
<p>Modern indexes don't fit on one machine. We use <strong>Segmented Merging</strong> (like LSM Trees) to allow for fast writes while maintaining searchable read-efficiency. This is how Lucene and ElasticSearch operate at their core.</p>

<h2>Conclusion</h2>
<p>Understanding the inverted index is the pre-requisite for understanding modern data systems. It is the bridge between human language and digital retrieval.</p>
`;
