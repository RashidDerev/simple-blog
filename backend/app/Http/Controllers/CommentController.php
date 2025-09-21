<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Comment;
use App\Models\Article;

class CommentController extends Controller
{
    public function store(Request $request, $id)
    {
        $validated = $request->validate([
            'author_name' => 'required|string|max:100',
            'content' => 'required|string',
        ]);

        $article = Article::findOrFail($id);
        $comment = new Comment($validated);
        $article->comments()->save($comment);

        return $comment;
    }
}
